export default class UserModel {
    constructor(
        name = "",
        email = "",
        password = "",
        cnic = "",
        phone = "",
        gender = ""
    ) {
        // CamelCase properties (used by forms)
        this.name = name;
        this.email = email;
        this.password = password;
        this.cnic = cnic;
        this.phone = phone;
        this.gender = gender;

        // Snake_case properties (used by Profile views and Backend)
        this.user_name = name;
        this.user_email = email;
        this.user_password = password;
        this.user_cnic = cnic;
        this.user_phone = phone;
        this.user_gender = gender;

        // Additional fields for profile completeness
        this.user_profile_photo = "";
        this.user_cnic_photos = ["", ""]; // [frontSide, backSide]
        this.user_stay_tenure = 0;
    }

    /**
     * Returns a plain object suitable for API requests.
     */
    toJSON() {
        return {
            user_name: this.name,
            user_email: this.email,
            user_password: this.password,
            user_cnic: this.cnic,
            user_phone: this.phone,
            user_gender: this.gender,
            user_profile_photo: this.user_profile_photo,
            user_cnic_photos: this.user_cnic_photos,
            user_stay_tenure: this.user_stay_tenure,
        };
    }

    /**
     * Static method to create a UserModel from a backend response object.
     */
    static fromJSON(data) {
        const user = new UserModel(
            data.user_name || "",
            data.user_email || "",
            data.user_password || "",
            data.user_cnic || "",
            data.user_phone || "",
            data.user_gender || ""
        );
        user.user_profile_photo = data.user_profile_photo || "";
        user.user_cnic_photos = data.user_cnic_photos || ["", ""];
        user.user_stay_tenure = data.user_stay_tenure || 0;
        return user;
    }
}
