const fs = require('fs');
const path = require('path');

// Domain to Model ownership map (simplified for checking)
const ownership = {
    iam: ['User', 'UserRole', 'FirebaseIdentity'],
    catalog: ['Experience', 'City', 'Region', 'PriceTier', 'AvailabilityRule', 'AvailabilitySlot', 'MediaAsset'],
    social: ['SocialComment', 'SocialProfile', 'SocialAction'],
    booking: ['Booking', 'OrderItem', 'PaymentRecord'],
    // Add other domains as they are built...
};

const srcDir = path.join(__dirname, 'apps', 'moduler-tripshepherd', 'src', 'modules');

let violations = 0;

function checkFile(filePath, domain) {
    const content = fs.readFileSync(filePath, 'utf8');

    // Look for direct prisma usage: this.prisma.<model>
    // This is a basic regex check for the pattern.
    Object.keys(ownership).forEach(otherDomain => {
        if (otherDomain === domain) return;

        ownership[otherDomain].forEach(model => {
            // Check for patterns like this.prisma.user.findMany
            // Lowercase match for prisma properties
            const modelProperty = model.charAt(0).toLowerCase() + model.slice(1);
            const regex = new RegExp(`this\\.prisma\\.${modelProperty}\\.`, 'g');

            if (regex.test(content)) {
                console.error(`Violation in ${filePath}: Direct access to ${model} model (owned by ${otherDomain}) is not allowed.`);
                violations++;
            }
        });
    });
}

function walk(dir, domain) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walk(fullPath, domain);
        } else if (file.endsWith('.ts')) {
            checkFile(fullPath, domain);
        }
    });
}

if (fs.existsSync(srcDir)) {
    const domains = fs.readdirSync(srcDir);
    domains.forEach(domain => {
        const domainPath = path.join(srcDir, domain);
        if (fs.statSync(domainPath).isDirectory()) {
            walk(domainPath, domain);
        }
    });
}

if (violations > 0) {
    console.error(`Total violations: ${violations}`);
    process.exit(1);
} else {
    console.log('Isolation check passed!');
}
