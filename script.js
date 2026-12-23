document.addEventListener("DOMContentLoaded", function () {

    const monthlyBtn = document.getElementById("monthly");
    const yearlyBtn = document.getElementById("yearly");

    const prices = document.querySelectorAll(".amount");
    const units = document.querySelectorAll(".unit");

    function setPeriod(period) {

        // Update prices
        prices.forEach(function (price) {

            const newPrice = price.getAttribute("data-" + period);

            if (newPrice !== null) {
                price.textContent = Number(newPrice).toLocaleString("en-IN");
            }

        });

        // Update billing labels
        units.forEach(function (unit) {

            unit.textContent = period === "monthly"
                ? "per month"
                : "per year";

        });

        // Update active button
        monthlyBtn.classList.toggle("active", period === "monthly");
        yearlyBtn.classList.toggle("active", period === "yearly");

        // Accessibility
        monthlyBtn.setAttribute(
            "aria-pressed",
            String(period === "monthly")
        );

        yearlyBtn.setAttribute(
            "aria-pressed",
            String(period === "yearly")
        );

    }

    // Monthly button
    monthlyBtn.addEventListener("click", function () {
        setPeriod("monthly");
    });

    // Yearly button
    yearlyBtn.addEventListener("click", function () {
        setPeriod("yearly");
    });

    // Default billing
    setPeriod("monthly");

});