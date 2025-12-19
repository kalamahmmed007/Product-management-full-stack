export const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

export const formatCurrency = (amount, currency = "USD") =>
    new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
