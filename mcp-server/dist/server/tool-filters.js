const filterRules = [
    {
        condition: (condition) => condition.isApiTokenAuth,
        excludeTools: ["kintone-get-apps", "kintone-add-app"],
    },
];
export function shouldEnableTool(toolName, condition) {
    for (const rule of filterRules) {
        if (rule.condition(condition) && rule.excludeTools.includes(toolName)) {
            return false;
        }
    }
    return true;
}
