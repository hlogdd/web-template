import { Rule } from "antd/es/form";

type TFunction = (key: string, options?: Record<string, any>) => string;

export const useGlobalConst = (t: TFunction) => {
    const RULES = {
        yeuCauNhap: {
            required: true,
            message: t("Validate.YeuCauNhap"),
        } as Rule,

        chiNhapEmail: {
            type: "email",
            message: t("Validate.ChiNhapEmail"),
        } as Rule,

        khongDuocNhapKhoangTrang: {
            pattern: /^\S*$/,
            message: t("Validate.CoChuaKhoangTrang"),
        } as Rule,

        khongDuocNhapKyTuDacBiet: {
            pattern: /^[^!@#\$%\^&\*\(\)\+=\{\}\[\]\|\\:;"'<>,\.\?\/]*$/,
            message: t("Validate.CoChuaKyTuDacBiet"),
        } as Rule,

        chiNhapSo: {
            pattern: /^[0-9]*$/,
            message: t("Validate.ChiNhapSo"),
        } as Rule,

        chiNhapChu: {
            pattern: /^[a-zA-ZÀ-ỹ\s]+$/,
            message: t("Validate.ChiNhapChu"),
        } as Rule,

        doDaiToiThieu: (min: number): Rule => ({
            min,
            message: t("Validate.DoDaiToiThieu", { min }),
        }),

        doDaiToiDa: (max: number): Rule => ({
            max,
            message: t("Validate.DoDaiToiDa", { max }),
        }),

        matKhauManh: {
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\._\-!@#$%^&*()])[a-zA-Z\d\._\-!@#$%^&*()]{8,}$/,
            message: t("Validate.MatKhauManh"),
        } as Rule,

        soLonHon: (min: number, unit = ""): Rule => ({
            validator(_: Rule, value) {
                if (value == null || value === "") return Promise.resolve();
                return Number(value) > min
                    ? Promise.resolve()
                    : Promise.reject(new Error(t("Validate.NhapSoLonHon", { min, unit })));
            },
        }),

        soNhoHon: (max: number, unit = ""): Rule => ({
            validator(_: Rule, value) {
                if (value == null || value === "") return Promise.resolve();
                return Number(value) < max
                    ? Promise.resolve()
                    : Promise.reject(new Error(t("Validate.NhapSoNhoHon", { max, unit })));
            },
        }),

        khongNhapSoAm: {
            validator(_: Rule, value) {
                if (value == null || value === "") return Promise.resolve();
                if (Number(value) < 0) {
                    return Promise.reject(new Error(t("Validate.KhongNhapSoAm"))); // key i18n
                }
                return Promise.resolve();
            },
        } as Rule,

        chiNhapSoNguyen: {
            validator(_: Rule, value) {
                if (value == null || value === "") return Promise.resolve();
                if (!Number.isInteger(Number(value))) {
                    return Promise.reject(new Error(t("Validate.ChiNhapSoNguyen"))); // key i18n
                }
                return Promise.resolve();
            },
        } as Rule,
    };

    return {
        APP: {
            NAME: "WEB_TEMPLATE",
        },
        ANTD: {
            FORM: {
                RULES,
                ITEMS: {},
            },
        },
    };
};
