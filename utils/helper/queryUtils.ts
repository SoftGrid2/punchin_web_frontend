export const extractOriginalQueryParams = (searchParams: URLSearchParams) => {
	const obfuscatedId = searchParams.get("id") ?? "";
	const obfuscatedCompanyId = searchParams.get("companyId") ?? "";
	const obfuscatedCompanyName = searchParams.get("companyName") ?? "";

	const id = obfuscatedId.split("-")[0];
	const companyId = obfuscatedCompanyId.split("-")[0];
	const companyName = obfuscatedCompanyName.split("-")[0];

	return { id, companyId, companyName };
};
