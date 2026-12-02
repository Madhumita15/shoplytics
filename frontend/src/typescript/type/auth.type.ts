export type UserRegisterType = {
    name: string;
    email: string;
    phone: string;
    password: string;
    profile_image?:File | null
}


export type LoginType = {
    email: string;
    password: string;
}

export type VendorRegisterType = {
    name: string;
    email: string;
    phone: string;
    password: string;
    shopName: string;
    shopAddress: string;
    profile_image?: File | null

}

export type UserType = {
  name: string;
  email: string;
  role: string;
  profile_image: string;
  phone: string;
};

export type verifyEmail = {
    email: string;
    otp: string
}
