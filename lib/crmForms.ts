export type CrmFormName = "home" | "sumate" | "testimonios";

/**
 * Formularios del CRM. El identificador y la variable del token van juntos: el
 * navegador solo elige el nombre y el servidor toma los dos de acá.
 */
export const crmForms: Record<CrmFormName, { id: string; tokenEnv: string }> = {
    home: {
        id: process.env.CRM_FORM_ID || "3ea2acd4-6503-42c1-ae1d-046371f7d497",
        tokenEnv: "CRM_TOKEN",
    },
    sumate: {
        id: "b0bf8516-99b3-4446-b5e9-237886055c7c",
        tokenEnv: "CRM_TOKEN_ESQUINAS_SUMATE",
    },
    testimonios: {
        id: "f1ecbc9d-2a67-4b93-ae37-40d8039ac925",
        tokenEnv: "CRM_TOKEN_ESQUINAS_TESTIMONIOS",
    },
};
