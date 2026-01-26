function kgtolbs(weight: number | string): number {
    // Narrowing
    if (typeof weight === 'number') {
        return weight * 2.2;
    } else {
        return parseFloat(weight) * 2.2;
    }
}

kgtolbs(10);
kgtolbs('10kg');