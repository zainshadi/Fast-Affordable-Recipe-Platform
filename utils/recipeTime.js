// Recipe times are free text, for example "5 minutes", "15 min" or "1 hour".
const toMinutes = (text) => {
    const value = Number.parseFloat(text);

    if (Number.isNaN(value)) {
        return null;
    }

    const unit = String(text).replace(/^[\d.\s]+/, "").toLowerCase();

    if (unit.startsWith("h")) {
        return value * 60;
    }

    return value;
};

// Quickest first. Recipes without a readable time go to the end.
const sortByTime = (recipes) => {
    const rank = (recipe) => {
        const minutes = toMinutes(recipe.time);
        return minutes === null ? Number.MAX_SAFE_INTEGER : minutes;
    };

    return [...recipes].sort((a, b) => rank(a) - rank(b));
};

// An empty or invalid limit means "no filter".
const filterByMaxTime = (recipes, maxTime) => {
    const limit = Number.parseInt(maxTime, 10);

    if (Number.isNaN(limit) || limit <= 0) {
        return recipes;
    }

    const quick = recipes.filter((recipe) => {
        const minutes = toMinutes(recipe.time);
        return minutes !== null && minutes <= limit;
    });

    return sortByTime(quick);
};

module.exports = {
    toMinutes,
    sortByTime,
    filterByMaxTime
};
