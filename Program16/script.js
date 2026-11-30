// 1. Format a name
function formatName() {
    const name = document.getElementById("nameInput").value.trim();

    const formattedName = name
        .toLowerCase()
        .split(" ")
        .filter(word => word.length > 0)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    document.getElementById("nameResult").textContent =
        formattedName || "Please enter a name.";
}

// 2. Create a URL-friendly slug
function createSlug() {
    const title = document.getElementById("slugInput").value.trim();

    const slug = title
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

    document.getElementById("slugResult").textContent =
        slug || "Please enter a title.";
}

// 3. Truncate text to 30 characters
function truncateText() {
    const text = document.getElementById("textInput").value.trim();
    const limit = 30;

    const result = text.length > limit
        ? `${text.slice(0, limit)}...`
        : text;

    document.getElementById("textResult").textContent =
        result || "Please enter some text.";
}

// 4. Mask an email address
function maskEmail() {
    const email = document.getElementById("emailInput").value.trim();
    const parts = email.split("@");

    if (parts.length !== 2 || !parts[0] || !parts[1]) {
        document.getElementById("emailResult").textContent =
            "Please enter a valid email address.";
        return;
    }

    const username = parts[0];
    const maskedUsername = username.length <= 2
        ? username.charAt(0) + "*"
        : username.charAt(0) +
          "*".repeat(username.length - 2) +
          username.charAt(username.length - 1);

    document.getElementById("emailResult").textContent =
        `${maskedUsername}@${parts[1]}`;
}
