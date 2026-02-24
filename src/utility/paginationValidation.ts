import response from "./response.js"
export const validatePagination = (page: number, limit: number) => {
    if (page === undefined || page < 1 || page > 1000) {
        return new response(700, 'Invalid Pagination Parameters')
    }
    if (limit === undefined || limit < 1 || limit > 1000) {
        return new response(700, 'Invalid Pagination Parameters')
    }
    const offset: number = limit * (page - 1)
    return new response(200, { offset, limit })
}
