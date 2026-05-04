
const Product = require("../models/Product");
class ProductController {
    async createProduct(req, res) {
        try {
            const { name, price, description } = req.body;
            if (!name || price === undefined || !description) {
                return res.status(400).json({
                    success: false,
                    message: "All fields are required"
                })
            }

            if (typeof price !== "number" || price <= 0) {
                return res.status(400).json({
                    success: false,
                    message: "Price should be a positive number. "
                })
            }

            // const product=new Product({
            //     name,
            //     price,
            //     description
            // })
            // await product.save();
            const product = await Product.create({
                name,
                price,
                description
            })
            return res.status(201).json({
                success: true,
                message: "Product created successfully",
                data: product
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }

    }

    async getAllProduct(req, res) {
        try {
            const product = await Product.findAll();
            return res.status(200).json({
                success: true,
                message: "All Products fetched successfully",
                data: product
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    async getSingleProduct(req, res) {
        try {
            const id = req.params.id
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "Id not found",

                })

            }
            const product = await Product.findByPk(id);
            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found",

                })

            }
            return res.status(200).json({
                success: true,
                message: "Single Product is fetched successfully",
                data: product
            })
        } catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    //without using update keyword
    // async updateProduct(req, res) {
    //     try {
    //         const id = req.params.id;

    //         // Validate ID
    //         if (!id || isNaN(id)) {
    //             return res.status(400).json({
    //                 success: false,
    //                 message: "Invalid id"
    //             });
    //         }

    //         const product = await Product.findByPk(id);

    //         if (!product) {
    //             return res.status(404).json({
    //                 success: false,
    //                 message: "Product not found"
    //             });
    //         }

    //         const { name, price, description } = req.body;

    //         // Check if nothing is sent
    //         if (
    //             name === undefined &&
    //             price === undefined &&
    //             description === undefined
    //         ) {
    //             return res.status(400).json({
    //                 success: false,
    //                 message: "No data provided to update"
    //             });
    //         }

    //         // NAME validation
    //         if (name !== undefined) {
    //             if (
    //                 name === null ||
    //                 typeof name !== "string" ||
    //                 name.trim() === ""
    //             ) {
    //                 return res.status(400).json({
    //                     success: false,
    //                     message: "Name cannot be null or empty"
    //                 });
    //             }
    //             product.name = name;
    //         }

    //         // PRICE validation
    //         if (price !== undefined) {
    //             if (
    //                 price === null ||
    //                 typeof price !== "number" ||
    //                 price <= 0
    //             ) {
    //                 return res.status(400).json({
    //                     success: false,
    //                     message: "Price must be a positive number"
    //                 });
    //             }
    //             product.price = price;
    //         }

    //         // DESCRIPTION validation
    //         if (description !== undefined) {
    //             if (
    //                 description === null ||
    //                 typeof description !== "string" ||
    //                 description.trim() === ""
    //             ) {
    //                 return res.status(400).json({
    //                     success: false,
    //                     message: "Description cannot be null or empty"
    //                 });
    //             }
    //             product.description = description;
    //         }

    //         await product.save();

    //         return res.status(200).json({
    //             success: true,
    //             message: "Product updated successfully",
    //             data: product
    //         });

    //     } catch (err) {
    //         return res.status(500).json({
    //             success: false,
    //             message: err.message
    //         });
    //     }
    // }

    // using update keyword
   async updateProduct(req, res) {
    try {
        const id = req.params.id;

        // Validate ID
        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid id"
            });
        }

        const { name, price, description } = req.body;

        // Check if nothing is sent
        if (
            name === undefined &&
            price === undefined &&
            description === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "No data provided to update"
            });
        }

        const updatedData = {};

        // NAME validation
        if (name !== undefined) {
            if (
                name === null ||
                typeof name !== "string" ||
                name.trim() === ""
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Name cannot be null or empty"
                });
            }
            updatedData.name = name;
        }

        // PRICE validation
        if (price !== undefined) {
            

            if (
                price === null ||
                typeof price !== "number" ||
                price <= 0
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Price must be a positive number"
                });
            }
            updatedData.price = price;
        }

        // DESCRIPTION validation
        if (description !== undefined) {
            if (
                description === null ||
                typeof description !== "string" ||
                description.trim() === ""
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Description cannot be null or empty"
                });
            }
            updatedData.description = description;
        }

        // UPDATE
        const [affectedRows] = await Product.update(updatedData, {
            where: { id }
        });

        if (affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Fetch updated product
        const updatedProduct = await Product.findByPk(id);

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        });

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: err.message
        });
    }
}

    async deleteProduct(req, res) {
        try {
            const id = req.params.id
            if (!id) {
                return res.status(400).json({
                    success: false,
                    message: "invalid id"
                })
            }

            const product = await Product.findByPk(id);
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found"

                })
            }

            await product.destroy()

            // await Product.destroy({
            //     where:{
            //         id : id
            //     }
            // })


            return res.status(200).json({
                success: true,
                message: "Product is deleted successfully.",

            })
        }
        catch (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

}



module.exports = new ProductController();