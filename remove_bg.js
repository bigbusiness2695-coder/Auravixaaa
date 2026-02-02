import { Jimp } from 'jimp';

async function removeBackground(inputPath, outputPath, tolerance = 0.2) {
    console.log(`Processing ${inputPath}...`);
    try {
        const image = await Jimp.read(inputPath);

        // Get background color from top-left pixel (0,0) directly from bitmap
        const idx0 = image.getPixelIndex(0, 0);
        const bgR = image.bitmap.data[idx0 + 0];
        const bgG = image.bitmap.data[idx0 + 1];
        const bgB = image.bitmap.data[idx0 + 2];

        console.log(`Detected background color: R=${bgR}, G=${bgG}, B=${bgB}`);

        image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
            const r = this.bitmap.data[idx + 0];
            const g = this.bitmap.data[idx + 1];
            const b = this.bitmap.data[idx + 2];

            const dist = Math.sqrt(
                Math.pow(r - bgR, 2) +
                Math.pow(g - bgG, 2) +
                Math.pow(b - bgB, 2)
            );

            // Distance threshold (max distance roughly 441)
            if (dist < 441 * tolerance) {
                this.bitmap.data[idx + 3] = 0; // Alpha 0
            }
        });

        await image.write(outputPath);
        console.log(`Saved transparent image to ${outputPath}`);
    } catch (err) {
        console.error("Error details:", err);
    }
}

const inputFile = "public/auravixa_logo.png";
const outputFile = "public/auravixa_logo_transparent.png";

removeBackground(inputFile, outputFile);
