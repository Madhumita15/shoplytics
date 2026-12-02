export const ENDPOINT = {
    auth: {
        login: "/auth/login",
        userRegister: "/auth/user/register",
        vendorRegister: "/auth/vendor/register",
        verifyEmail: "/auth/verify-email",
        logout: "/auth/logout"
    },
    product:{
        create: "/products",
        latest: "/products/latest",
        admin: {
            get: "/admin/products"
        },
        vendor: {
            get: "/vendor/products"
        }
    },
    category:{
        user:{
            get: "/allCategory"
        },
        admin:{
            get: "/categories"
        }
    },
    blogCategory: {
        user: {
            get: "/blog/allCategory"
        },
        admin: {
            get: "/blog/categories"
        }

    },
    blog:{
        create: "/blogs",
        admin: {
            get: "/admin/blogs"
        }
    },
    vendor: {
        customerVendors: "/vendors",
        admin:{
            get: "/vendors/pending",
        }
        
    },
    review: {
        get: "/reviews"
    }


}