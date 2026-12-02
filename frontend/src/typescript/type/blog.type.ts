export type BlogType = {
    title: string;
    content: string
}

export type BlogFormType = {
    title: string;
    content: string;
    blog_image?: File | null;
    categoryId: string
}