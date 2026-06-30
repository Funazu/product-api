import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
    private products: Product[] = [
        {
            id: 1,
            name: 'Laptop',
            price: 10000000,
            category: 'Elektronik',
            stock: 10,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 2,
            name: 'Mouse',
            price: 150000,
            category: 'Aksesoris',
            stock: 50,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 3,
            name: 'Keyboard',
            price: 300000,
            category: 'Aksesoris',
            stock: 30,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 4,
            name: 'Monitor',
            price: 2500000,
            category: 'Elektronik',
            stock: 15,
            isAvailable: true,
            createdAt: new Date(),
        },
        {
            id: 5,
            name: 'Headset',
            price: 500000,
            category: 'Audio',
            stock: 25,
            isAvailable: false,
            createdAt: new Date(),
        },
    ];

    private nextId = 6;

    findAll(): Product[] {
        return this.products;
    }

    findById(id: number): Product {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
            throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
        }
        return product;
    }

    create(productData: Omit<Product, 'id' | 'createdAt'>): Product {
        const newProduct: Product = {
            id: this.nextId++,
            ...productData,
            createdAt: new Date(),
        };
        this.products.push(newProduct);
        return newProduct;
    }

    update(id: number, productData: Partial<Omit<Product, 'id' | 'createdAt'>>): Product {
        const product = this.findById(id);
        if (productData.name !== undefined) product.name = productData.name;
        if (productData.price !== undefined) product.price = productData.price;
        if (productData.category !== undefined) product.category = productData.category;
        if (productData.stock !== undefined) product.stock = productData.stock;
        if (productData.isAvailable !== undefined) product.isAvailable = productData.isAvailable;
        return product;
    }

    delete(id: number): void {
        const index = this.products.findIndex((p) => p.id === id);
        if (index === -1) {
            throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
        }
        this.products.splice(index, 1);
    }

    findByCategory(category: string): Product[] {
        return this.products.filter(
            (p) => p.category.toLowerCase() === category.toLowerCase(),
        );
    }

    findAvailable(): Product[] {
        return this.products.filter((p) => p.stock > 0 && p.isAvailable === true);
    }
}
