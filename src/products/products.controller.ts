import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Param,
    Body,
    ParseIntPipe,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './interfaces/product.interface';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) { }

    @Get()
    findAll(): Product[] {
        return this.productsService.findAll();
    }

    @Get('available')
    findAvailable(): Product[] {
        return this.productsService.findAvailable();
    }

    @Get('category/:category')
    findByCategory(@Param('category') category: string): Product[] {
        return this.productsService.findByCategory(category);
    }

    @Get(':id')
    findById(@Param('id', ParseIntPipe) id: number): Product {
        return this.productsService.findById(id);
    }

    @Post()
    create(
        @Body()
        productData: Omit<Product, 'id' | 'createdAt'>,
    ): Product {
        return this.productsService.create(productData);
    }

    @Put(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body()
        productData: Partial<Omit<Product, 'id' | 'createdAt'>>,
    ): Product {
        return this.productsService.update(id, productData);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number): { message: string } {
        this.productsService.delete(id);
        return { message: `Produk dengan id ${id} berhasil dihapus` };
    }
}
