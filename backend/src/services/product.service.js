const {
  Product,
  ProductVariant,
  User,
  Category,
} = require("../association/association");

const httpStatusCode = require("../utils/httpStatusCode");
const cloudinary = require("../config/cloudinary.config");
const sequelize = require("../config/dbCon");

const createProductService = async ({
  title,
  description,
  category,
  variants,
  files,
  user,
}) => {
  const productImage = files.map((product) => product.path);
  const productPublicId = files.map((product) => product.filename);

  const newProduct = await Product.create(
    {
      title: title,
      description: description,
      category: category,
      product_image: productImage,
      userId: user.id,
      product_public_id: productPublicId,
      productVariants: variants.map((variant) => ({
        size: variant.size,
        color: variant.color,
        price: Number(variant.price),
        stock: Number(variant.stock),
      })),
      status:
        user.role === "vendor" && user.vendorStatus === "approved"
          ? "inActive"
          : "active",
      approvalStatus: user.role === "admin" ? "approved" : "pending",
    },
    {
      include: [
        {
          model: ProductVariant,
          as: "productVariants",
        },
      ],
    },
  );

  return newProduct;
};

const getProductByIdService = async (id) => {
  const product = await Product.findByPk(id, {
    include: [
      {
        model: ProductVariant,
        as: "productVariants",
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
      {
        model: Category,
        as: "productCategory",
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      },
    ],
  });
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  const updatedProduct = {
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image),
    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id),
  };

  return updatedProduct;
};

const getProductByCustomerService = async () => {
  const products = await Product.findAll({
    where: { status: "active", approvalStatus: "approved" },
    include: [
      {
        model: ProductVariant,
        as: "productVariants",
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
      {
        model: Category,
        as: "productCategory",
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      },
    ],
  });

  const updatedProducts = products.map((product) => ({
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image || "[]"),

    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id || "[]"),
  }));
  if (products.length === 0) {
    const error = new Error("No products found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return updatedProducts;
};



const getLatestProductService = async () => {
  const products = await Product.findAll({
    where: { status: "active", approvalStatus: "approved" },
    include: [
      {
        model: ProductVariant,
        as: "productVariants",
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
      {
        model: Category,
        as: "productCategory",
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      },
    ],
    order: [["createdAt", "DESC"]],
    limit: 8
  });

  const updatedProducts = products.map((product) => ({
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image || "[]"),

    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id || "[]"),
  }));
  if (products.length === 0) {
    const error = new Error("No products found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  return updatedProducts;
};

const getProductsByAdminService = async ({limit, offset}) => {
  const {rows, count} = await Product.findAndCountAll({
    include: [
      {
        model: ProductVariant,
        as: "productVariants",
      },
      {
        model: User,
        as: "user",
        attributes: {
          exclude: [
            "refreshToken",
            "password",
            "profile_public_id",
            "createdAt",
            "updatedAt",
            "isEmailVerifed",
          ],
        },
      },
      {
        model: Category,
        as: "productCategory",
        attributes: {
          exclude: ["createdAt", "updatedAt"],
        },
      },
    ],
    limit,
    offset,
    distinct: true,
    order: [["createdAt", "DESC"]]
  });

  if (rows.length === 0) {
    const error = new Error("No products found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  const updatedProducts = rows.map((product) => ({
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image || "[]"),

    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id || "[]"),
  }));

  return {
    products: updatedProducts,
    totalProducts: count
  };
};

const getProductsByVendorService = async (id) => {
  const products = await Product.findAll(
    { where: { userId: id } ,
      include: [
        {
          model: ProductVariant,
          as: "productVariants",
        },
        {
          model: User,
          as: "user",
          attributes: {
            exclude: [
              "refreshToken",
              "password",
              "profile_public_id",
              "createdAt",
              "updatedAt",
              "isEmailVerifed",
            ],
          },
        },
        {
          model: Category,
          as: "productCategory",
          attributes: {
            exclude: ["createdAt", "updatedAt"],
          },
        },
      ],
    },
  );

  if (products.length === 0) {
    const error = new Error("No products found");
    error.statusCode = httpStatusCode.OK;
    throw error;
  }

  const updatedProducts = products.map((product) => ({
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image || "[]"),
    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id || "[]"),
  }));

  return updatedProducts;
};

const updateProductService = async ({
  title,
  description,
  category,
  variants,
  id,
  files,
  user,
}) => {
  const transaction = await sequelize.transaction();
  let oldPublicId = [];
  try {
    const product = await Product.findByPk(id, {
      transaction,
    });

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = httpStatusCode.NOT_FOUND;
      throw error;
    }
    if (user.role === "vendor" && user.vendorStatus === "approved") {
      if (product.userId !== user.id) {
        const error = new Error("You are not the author of this product");
        error.statusCode = httpStatusCode.BAD_REQUEST;
        throw error;
      }
    }
    product.title = title ?? product.title;
    product.description = description ?? product.description;
    product.category = category ?? product.category;
    console.log("productpublicid", product.product_public_id);
    if (files && files.length > 0) {
      oldPublicId = JSON.parse(product.product_public_id);

      const newProductPulicId = files.map((file) => file.filename);
      const newProductImage = files.map((file) => file.path);
      product.product_public_id = newProductPulicId;
      product.product_image = newProductImage;
    }
    console.log("oldpu", oldPublicId);
    await product.save({ transaction });

    for (let productVariant of variants) {
      const { id: variantId, size, color, stock, price } = productVariant;
      console.log("variantd", variantId);
      if (variantId) {
        const variant = await ProductVariant.findOne({
          where: { id: variantId, productId: product.id },
          transaction,
        });
        if (!variant) {
          const error = new Error("Variant not found");
          error.statusCode = httpStatusCode.NOT_FOUND;
          throw error;
        }

        variant.size = size ?? variant.size;
        variant.color = color ?? variant.color;
        variant.stock = stock ?? variant.stock;
        variant.price = price ?? variant.price;

        await variant.save({ transaction });
      } else {
        await ProductVariant.create(
          {
            size: size,
            color: color,
            stock: stock,
            price: price,
            productId: product.id,
          },
          {
            transaction,
          },
        );
      }
    }

    const productById = await Product.findByPk(id, {
      include: [
        {
          model: ProductVariant,
          as: "productVariants",
        },
      ],
      transaction,
    });
    const updatedProduct = {
      ...productById.toJSON(),
      product_image: Array.isArray(productById.product_image)
        ? productById.product_image
        : JSON.parse(productById.product_image),
      product_public_id: Array.isArray(productById.product_public_id)
        ? productById.product_public_id
        : JSON.parse(productById.product_public_id),
    };
    await transaction.commit();
    console.log("oldpublic", oldPublicId);
    if (oldPublicId.length > 0) {
      const results = await Promise.allSettled(
        oldPublicId.map((publicId) => cloudinary.uploader.destroy(publicId)),
      );

      results.forEach((result) => {
        if (result.status === "rejected") {
          console.error("Cloudinary deletion failed:", result.reason);
        }
      });
    }
    return updatedProduct;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

const deleteProductServices = async ({ id, user }) => {
  const product = await Product.findByPk(id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }
  if (user.role === "vendor" && user.vendorStatus === "approved") {
    if (product.userId !== user.id) {
      const error = new Error("You are not the author of this product");
      error.statusCode = httpStatusCode.BAD_REQUEST;
      throw error;
    }
  }
  const updatedProduct = {
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image),
    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id),
  };
  if (updatedProduct.product_image) {
    const deleteProduct = updatedProduct.product_public_id.map((prdt) =>
      cloudinary.uploader.destroy(prdt),
    );
    await Promise.all(deleteProduct);
  }
  await product.destroy({ where: { id: id } });

  return product;
};

const changeProductStatusService = async ({ id, status }) => {
  const product = await Product.findByPk(id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  product.status = status;
  await product.save();
  const updatedProduct = {
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image),
    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id),
  };
  return updatedProduct;
};

const changeProductApprovalStatusService = async ({ id, approvalStatus }) => {
  const product = await Product.findByPk(id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = httpStatusCode.NOT_FOUND;
    throw error;
  }

  if (product.approvalStatus !== "pending") {
    const error = new Error("Product approval status already update");
    error.statusCode = httpStatusCode.BAD_REQUEST;
    throw error;
  }

  product.approvalStatus = approvalStatus;
  if (approvalStatus === "approved") {
    if (product.status === "inActive") {
      product.status = "active";
    }
  }

  await product.save();
  const updatedProduct = {
    ...product.toJSON(),
    product_image: Array.isArray(product.product_image)
      ? product.product_image
      : JSON.parse(product.product_image),
    product_public_id: Array.isArray(product.product_public_id)
      ? product.product_public_id
      : JSON.parse(product.product_public_id),
  };
  return updatedProduct;
};

module.exports = {
  createProductService,
  deleteProductServices,
  updateProductService,
  getProductByIdService,
  getProductByCustomerService,
  getProductsByAdminService,
  getProductsByVendorService,
  changeProductStatusService,
  changeProductApprovalStatusService,
  getLatestProductService
};
