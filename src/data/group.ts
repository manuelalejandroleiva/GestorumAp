export const groupItems = (items: any, groupSize: number) => {
    const grouped = [];
    for (let i = 0; i < items.length; i += groupSize) {
        grouped.push(items.slice(i, i + groupSize));
    }
    return grouped;
};