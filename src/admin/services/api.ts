
import { toast } from "sonner";

// Generic Type for Entities
export interface BaseEntity {
    id: string;
    [key: string]: any;
}

export class MockService<T extends BaseEntity> {
    private key: string;
    private initialData: T[];

    constructor(key: string, initialData: T[]) {
        this.key = key;
        this.initialData = initialData;
    }

    // Load data from LocalStorage or Initial Data
    getAll(): T[] {
        try {
            const stored = localStorage.getItem(this.key);
            if (stored) {
                return JSON.parse(stored);
            }
            return this.initialData;
        } catch (e) {
            console.error("Error loading data", e);
            return this.initialData;
        }
    }

    getById(id: string): T | undefined {
        const all = this.getAll();
        return all.find((item) => item.id === id);
    }

    create(item: Omit<T, "id">): T {
        const all = this.getAll();
        const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) } as T;

        // Simulate delay
        this.save([...all, newItem]);
        return newItem;
    }

    update(id: string, updates: Partial<T>): T | null {
        const all = this.getAll();
        const index = all.findIndex((item) => item.id === id);
        if (index === -1) return null;

        const updatedItem = { ...all[index], ...updates };
        all[index] = updatedItem;

        this.save(all);
        return updatedItem;
    }

    delete(id: string): boolean {
        const all = this.getAll();
        const filtered = all.filter((item) => item.id !== id);
        if (filtered.length === all.length) return false;

        this.save(filtered);
        return true;
    }

    private save(data: T[]) {
        localStorage.setItem(this.key, JSON.stringify(data));
        // Trigger storage event for cross-tab sync if needed, 
        // or just rely on react-query invalidation in real app
    }

    // Reset to initial data (for demo purposes)
    reset() {
        localStorage.removeItem(this.key);
        toast.info(`Reset ${this.key} to default data`);
    }
}
