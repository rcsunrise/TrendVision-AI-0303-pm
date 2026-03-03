/**
 * TrendVision 材质存储助手
 * 使用 IndexedDB 存储高分辨率面料图，避免内存限制并支持持久化缓存
 */
export const TrendVisionStorage = {
    dbName: "TrendVisionDB",
    storeName: "AEP_Images",

    async init(): Promise<IDBDatabase> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);
            request.onupgradeneeded = (e: any) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject("数据库初始化失败");
        });
    },

    /**
     * 存储高分辨率面料图
     * @param id 唯一标识符 (如 AEP 编码)
     * @param blob 图片 Blob 对象
     */
    async saveImage(id: string, blob: Blob): Promise<void> {
        const db = await this.init();
        const tx = db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).put(blob, id);
        return new Promise((resolve, reject) => {
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject("存储图片失败");
        });
    },

    /**
     * 获取图片并生成临时 URL 用于 UI 展示
     * @param id 唯一标识符
     * @returns 临时 URL 字符串
     */
    async getImageUrl(id: string): Promise<string | null> {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, "readonly");
            const req = tx.objectStore(this.storeName).get(id);
            req.onsuccess = () => {
                if (req.result) {
                    resolve(URL.createObjectURL(req.result));
                } else {
                    resolve(null);
                }
            };
            req.onerror = () => reject("获取图片失败");
        });
    },

    /**
     * 删除存储的图片
     * @param id 唯一标识符
     */
    async deleteImage(id: string): Promise<void> {
        const db = await this.init();
        const tx = db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).delete(id);
        return new Promise((resolve, reject) => {
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject("删除图片失败");
        });
    },

    /**
     * 压缩 AEP 图像以保证存储效率和材质真实性
     * @param blob 原始图片 Blob
     * @param maxWidth 最大宽度，默认 1024px
     * @returns 压缩后的 Blob (JPEG, 0.8 质量)
     */
    async compressAEPImage(blob: Blob, maxWidth = 1024): Promise<Blob> {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = URL.createObjectURL(blob);
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const scale = maxWidth / img.width;
                
                // 如果图片本身比 maxWidth 小，则不放大
                const finalWidth = img.width > maxWidth ? maxWidth : img.width;
                const finalScale = finalWidth / img.width;
                
                canvas.width = finalWidth;
                canvas.height = img.height * finalScale;
                
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    reject("无法创建 Canvas 上下文");
                    return;
                }
                
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                
                canvas.toBlob((compressedBlob) => {
                    if (compressedBlob) {
                        resolve(compressedBlob);
                    } else {
                        reject("图片压缩失败");
                    }
                    URL.revokeObjectURL(img.src);
                }, 'image/jpeg', 0.8); // 80% 质量足以保证材质真实性
            };
            img.onerror = () => reject("图片加载失败");
        });
    }
};
