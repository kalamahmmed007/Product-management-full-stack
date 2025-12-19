export const getPagination = (page = 1, limit = 10) => {
    const parsedPage = parseInt(page, 10);
    const parsedLimit = parseInt(limit, 10);
    const skip = (parsedPage - 1) * parsedLimit;
    return { skip, limit: parsedLimit };
}