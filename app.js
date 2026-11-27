/* =========================================================
   SNAPMOMENT PHOTO BOOTH
   app.js
   ========================================================= */


/* =========================================================
   START APP
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {


        /* =================================================
           ELEMENT
           ================================================= */

        const homeSection =
            document.getElementById(
                "homeSection"
            );


        const frameSection =
            document.getElementById(
                "frameSection"
            );


        const cameraSection =
            document.getElementById(
                "cameraSection"
            );


        const resultSection =
            document.getElementById(
                "resultSection"
            );


        const startBtn =
            document.getElementById(
                "startBtn"
            );


        const frameBackBtn =
            document.getElementById(
                "frameBackBtn"
            );


        const cameraBackBtn =
            document.getElementById(
                "cameraBackBtn"
            );


        const continueBtn =
            document.getElementById(
                "continueBtn"
            );


        const frameCards =
            document.querySelectorAll(
                ".frame-card"
            );


        const video =
            document.getElementById(
                "video"
            );


        const canvas =
            document.getElementById(
                "canvas"
            );


        const captureBtn =
            document.getElementById(
                "captureBtn"
            );


        const countdown =
            document.getElementById(
                "countdown"
            );


        const photoCounter =
            document.getElementById(
                "photoCounter"
            );


        const cameraFrame =
            document.getElementById(
                "cameraFrame"
            );


        const selectedFrameName =
            document.getElementById(
                "selectedFrameName"
            );


        const captureInstruction =
            document.getElementById(
                "captureInstruction"
            );


        const resultImage =
            document.getElementById(
                "resultImage"
            );


        const retakeBtn =
            document.getElementById(
                "retakeBtn"
            );


        const downloadBtn =
            document.getElementById(
                "downloadBtn"
            );


        /* =================================================
           SETTINGS
           ================================================= */

        const TOTAL_PHOTOS = 3;

        const COUNTDOWN_SECONDS = 3;


        /* =================================================
           STATE
           ================================================= */

        let stream = null;

        let selectedFrame = "sweet";

        let selectedFrameLabel =
            "Sweet Diary";

        let photos = [];

        let currentPhoto = 0;

        let isCountingDown = false;


        /* =================================================
           FRAME DATA
           ================================================= */

        const frameData = {

            sweet: {

                name: "Sweet Diary",

                background: "#fff0f4",

                border: "#e990ad",

                text: "#d9668a",

                title: "SWEET DIARY",

                footer:
                    "made for little moments"

            },


            flower: {

                name: "Flower Day",

                background: "#fff8df",

                border: "#e6c363",

                text: "#92752c",

                title: "FLOWER DAY",

                footer:
                    "a little sunshine"

            },


            bunny: {

                name: "Bunny Club",

                background: "#f3edff",

                border: "#aa8cda",

                text: "#7856b8",

                title: "BUNNY CLUB",

                footer:
                    "soft days, happy hearts"

            },


            kawaii: {

                name: "Kawaii Pop",

                background: "#eaf8ff",

                border: "#79c3de",

                text: "#4e9db9",

                title: "KAWAII POP",

                footer:
                    "just being cute"

            },


            love: {

                name: "Love Letter",

                background: "#fff1f2",

                border: "#df8b96",

                text: "#c96170",

                title: "LOVE LETTER",

                footer:
                    "with love"

            },


            minimal: {

                name: "Minimal Film",

                background: "#f2f0ec",

                border: "#292629",

                text: "#292629",

                title: "SNAPMOMENT",

                footer:
                    "analog memories"

            }

        };


        /* =================================================
           INITIAL
           ================================================= */

        showSection(homeSection);

        updateFrame();

        updateCounter();

        updateInstruction(
            "Siap untuk foto pertama?"
        );


        /* =================================================
           HOME → FRAME
           ================================================= */

        startBtn.addEventListener(
            "click",
            () => {

                showSection(
                    frameSection
                );

            }
        );


        /* =================================================
           FRAME SELECTION
           ================================================= */

        frameCards.forEach(
            card => {

                card.addEventListener(
                    "click",
                    () => {


                        frameCards.forEach(
                            item => {

                                item.classList.remove(
                                    "selected"
                                );

                            }
                        );


                        card.classList.add(
                            "selected"
                        );


                        selectedFrame =
                            card.dataset.frame;


                        selectedFrameLabel =
                            frameData[
                                selectedFrame
                            ].name;


                        updateFrame();

                    }
                );

            }
        );


        /* =================================================
           UPDATE FRAME
           ================================================= */

        function updateFrame() {

            if (cameraFrame) {

                cameraFrame.className =
                    `camera-frame ${selectedFrame}`;

            }


            if (selectedFrameName) {

                selectedFrameName.textContent =
                    selectedFrameLabel;

            }


            /*
             * Update tulisan frame
             */

            const topTitle =
                cameraFrame?.querySelector(
                    ".camera-frame-top strong"
                );


            const footer =
                cameraFrame?.querySelector(
                    ".camera-frame-bottom span"
                );


            if (topTitle) {

                topTitle.textContent =
                    frameData[
                        selectedFrame
                    ].title;

            }


            if (footer) {

                footer.textContent =
                    frameData[
                        selectedFrame
                    ].footer;

            }

        }


        /* =================================================
           FRAME → CAMERA
           ================================================= */

        continueBtn.addEventListener(
            "click",
            async () => {


                resetSession();

                showSection(
                    cameraSection
                );


                try {

                    await startCamera();

                    captureBtn.disabled =
                        false;

                    updateInstruction(
                        "Siap untuk foto pertama?"
                    );

                } catch (error) {

                    console.error(
                        "Camera error:",
                        error
                    );


                    alert(
                        "Kamera tidak dapat digunakan.\n\n" +
                        "Pastikan browser sudah memberikan izin kamera."
                    );


                    showSection(
                        frameSection
                    );

                }

            }
        );


        /* =================================================
           START CAMERA
           ================================================= */

        async function startCamera() {


            stopCamera();


            if (
                !navigator.mediaDevices ||
                !navigator.mediaDevices
                    .getUserMedia
            ) {

                throw new Error(
                    "Browser tidak mendukung kamera."
                );

            }


            stream =
                await navigator.mediaDevices
                    .getUserMedia({

                        video: {

                            facingMode:
                                "user",

                            width: {

                                ideal: 1280

                            },

                            height: {

                                ideal: 960

                            }

                        },

                        audio: false

                    });


            video.srcObject =
                stream;


            video.setAttribute(
                "playsinline",
                ""
            );


            video.muted = true;


            await video.play();

        }


        /* =================================================
           STOP CAMERA
           ================================================= */

        function stopCamera() {

            if (!stream) {
                return;
            }


            stream
                .getTracks()
                .forEach(
                    track => {

                        track.stop();

                    }
                );


            stream = null;


            if (video) {

                video.srcObject =
                    null;

            }

        }


        /* =================================================
           RESET SESSION
           ================================================= */

        function resetSession() {

            photos = [];

            currentPhoto = 0;

            isCountingDown = false;


            if (countdown) {

                countdown.textContent =
                    "";

                countdown.classList.remove(
                    "show"
                );

            }


            updateCounter();


            updateInstruction(
                "Siap untuk foto pertama?"
            );


            captureBtn.disabled =
                false;

        }


        /* =================================================
           CAPTURE BUTTON
           ================================================= */

        captureBtn.addEventListener(
            "click",
            async () => {


                /*
                 * Jangan izinkan double click
                 */

                if (isCountingDown) {

                    return;

                }


                /*
                 * Kalau sudah 3 foto
                 */

                if (
                    currentPhoto >=
                    TOTAL_PHOTOS
                ) {

                    return;

                }


                /*
                 * Kamera harus siap
                 */

                if (
                    !video ||
                    video.readyState < 2
                ) {

                    alert(
                        "Kamera belum siap."
                    );

                    return;

                }


                isCountingDown =
                    true;


                captureBtn.disabled =
                    true;


                updateInstruction(
                    "Bersiap..."
                );


                /*
                 * COUNTDOWN
                 */

                await countdownAnimation();


                /*
                 * AMBIL SATU FOTO
                 */

                const photo =
                    capturePhoto();


                if (photo) {

                    photos.push(
                        photo
                    );

                    currentPhoto++;

                    updateCounter();

                }


                isCountingDown =
                    false;


                /*
                 * BELUM 3 FOTO
                 */

                if (
                    currentPhoto <
                    TOTAL_PHOTOS
                ) {

                    captureBtn.disabled =
                        false;


                    updateInstruction(
                        `Siap untuk foto ${currentPhoto + 1}?`
                    );


                    return;

                }


                /*
                 * SUDAH 3 FOTO
                 */

                updateInstruction(
                    "Semua foto selesai ✦"
                );


                captureBtn.disabled =
                    true;


                stopCamera();


                createFinalPhoto();

            }
        );


        /* =================================================
           COUNTDOWN
           ================================================= */

        function countdownAnimation() {

            return new Promise(
                resolve => {


                    let number =
                        COUNTDOWN_SECONDS;


                    countdown.classList.add(
                        "show"
                    );


                    countdown.textContent =
                        number;


                    const timer =
                        setInterval(
                            () => {


                                number--;


                                if (
                                    number >
                                    0
                                ) {

                                    countdown.textContent =
                                        number;

                                } else {

                                    countdown.textContent =
                                        "✦";

                                }


                                if (
                                    number <=
                                    0
                                ) {

                                    clearInterval(
                                        timer
                                    );


                                    setTimeout(
                                        () => {


                                            countdown.classList.remove(
                                                "show"
                                            );


                                            countdown.textContent =
                                                "";


                                            resolve();

                                        },
                                        450
                                    );

                                }

                            },
                            1000
                        );

                }
            );

        }


        /* =================================================
           CAPTURE PHOTO
           ================================================= */

        function capturePhoto() {


            const width =
                video.videoWidth;


            const height =
                video.videoHeight;


            if (
                !width ||
                !height
            ) {

                return null;

            }


            canvas.width =
                width;


            canvas.height =
                height;


            const ctx =
                canvas.getContext(
                    "2d"
                );


            /*
             * Mirror kamera
             */

            ctx.save();


            ctx.translate(
                width,
                0
            );


            ctx.scale(
                -1,
                1
            );


            ctx.drawImage(
                video,
                0,
                0,
                width,
                height
            );


            ctx.restore();


            return canvas.toDataURL(
                "image/jpeg",
                0.94
            );

        }


        /* =================================================
           CREATE FINAL PHOTO
           ================================================= */

        async function createFinalPhoto() {


            if (
                photos.length ===
                0
            ) {

                return;

            }


            const images =
                await loadImages(
                    photos
                );


            drawPhotoStrip(
                images
            );


            showSection(
                resultSection
            );

        }


        /* =================================================
           LOAD IMAGES
           ================================================= */

        function loadImages(
            sources
        ) {

            return Promise.all(

                sources.map(
                    src => {

                        return new Promise(
                            resolve => {

                                const img =
                                    new Image();


                                img.onload =
                                    () => {

                                        resolve(
                                            img
                                        );

                                    };


                                img.src =
                                    src;

                            }
                        );

                    }
                )

            );

        }


        /* =================================================
           DRAW PHOTO STRIP
           ================================================= */

        function drawPhotoStrip(
            images
        ) {


            /*
             * Ukuran hasil
             */

            const photoWidth =
                800;


            const photoHeight =
                Math.round(
                    photoWidth *
                    (
                        images[0]
                            .height /
                        images[0]
                            .width
                    )
                );


            const outerPadding =
                38;


            const gap =
                20;


            /*
             * Ruang dekorasi
             */

            const headerHeight =
                85;


            const footerHeight =
                85;


            const canvasWidth =
                photoWidth +
                outerPadding * 2;


            const canvasHeight =
                headerHeight +
                footerHeight +
                (
                    photoHeight *
                    images.length
                ) +
                (
                    gap *
                    (
                        images.length -
                        1
                    )
                ) +
                outerPadding * 2;


            canvas.width =
                canvasWidth;


            canvas.height =
                canvasHeight;


            const ctx =
                canvas.getContext(
                    "2d"
                );


            const data =
                frameData[
                    selectedFrame
                ];


            /*
             * BACKGROUND
             */

            ctx.fillStyle =
                data.background;


            ctx.fillRect(
                0,
                0,
                canvasWidth,
                canvasHeight
            );


            /*
             * TOP DECORATION
             */

            drawHeader(
                ctx,
                canvasWidth,
                data
            );


            /*
             * PHOTOS
             */

            images.forEach(
                (
                    img,
                    index
                ) => {


                    const x =
                        outerPadding;


                    const y =
                        headerHeight +
                        outerPadding +
                        index *
                        (
                            photoHeight +
                            gap
                        );


                    /*
                     * Foto
                     */

                    ctx.drawImage(
                        img,
                        x,
                        y,
                        photoWidth,
                        photoHeight
                    );


                    /*
                     * Border
                     */

                    ctx.save();


                    ctx.strokeStyle =
                        data.border;


                    ctx.lineWidth =
                        12;


                    ctx.strokeRect(
                        x,
                        y,
                        photoWidth,
                        photoHeight
                    );


                    ctx.restore();


                    /*
                     * Nomor foto kecil
                     */

                    drawPhotoNumber(
                        ctx,
                        x,
                        y,
                        index + 1,
                        data
                    );

                }
            );


            /*
             * FOOTER
             */

            drawFooter(
                ctx,
                canvasWidth,
                canvasHeight,
                data
            );


            /*
             * INNER BORDER
             */

            ctx.save();


            ctx.strokeStyle =
                data.border;


            ctx.globalAlpha =
                .35;


            ctx.lineWidth =
                1;


            ctx.strokeRect(
                15,
                15,
                canvasWidth - 30,
                canvasHeight - 30
            );


            ctx.restore();


            /*
             * FINAL IMAGE
             */

            resultImage.src =
                canvas.toDataURL(
                    "image/jpeg",
                    0.96
                );

        }


        /* =================================================
           DRAW HEADER
           ================================================= */

        function drawHeader(
            ctx,
            width,
            data
        ) {


            ctx.save();


            ctx.fillStyle =
                data.text;


            ctx.textAlign =
                "center";


            ctx.textBaseline =
                "middle";


            /*
             * Decorative symbols
             */

            ctx.font =
                "28px Arial";


            if (
                selectedFrame ===
                "sweet"
            ) {

                ctx.fillText(
                    "✦       ♡       ✦",
                    width / 2,
                    25
                );

            }


            else if (
                selectedFrame ===
                "flower"
            ) {

                ctx.fillText(
                    "✿       ❀       ✿",
                    width / 2,
                    25
                );

            }


            else if (
                selectedFrame ===
                "bunny"
            ) {

                ctx.font =
                    "28px Arial";


                ctx.fillText(
                    "♡       •ᴗ•       ♡",
                    width / 2,
                    25
                );

            }


            else if (
                selectedFrame ===
                "kawaii"
            ) {

                ctx.fillText(
                    "★       ✦       ♡",
                    width / 2,
                    25
                );

            }


            else if (
                selectedFrame ===
                "love"
            ) {

                ctx.fillText(
                    "♥       ♡       ♥",
                    width / 2,
                    25
                );

            }


            else {

                ctx.font =
                    "11px Arial";


                ctx.fillText(
                    "S N A P M O M E N T",
                    width / 2,
                    25
                );

            }


            /*
             * TITLE
             */

            ctx.font =
                "bold 17px Georgia";


            ctx.fillText(
                data.title,
                width / 2,
                60
            );


            ctx.restore();

        }


        /* =================================================
           DRAW PHOTO NUMBER
           ================================================= */

        function drawPhotoNumber(
            ctx,
            x,
            y,
            number,
            data
        ) {


            ctx.save();


            ctx.fillStyle =
                data.border;


            ctx.globalAlpha =
                .9;


            ctx.fillRect(
                x + 12,
                y + 12,
                28,
                28
            );


            ctx.fillStyle =
                "#ffffff";


            ctx.font =
                "bold 12px Arial";


            ctx.textAlign =
                "center";


            ctx.textBaseline =
                "middle";


            ctx.fillText(
                number,
                x + 26,
                y + 26
            );


            ctx.restore();

        }


        /* =================================================
           DRAW FOOTER
           ================================================= */

        function drawFooter(
            ctx,
            width,
            height,
            data
        ) {


            ctx.save();


            ctx.fillStyle =
                data.text;


            ctx.textAlign =
                "center";


            ctx.textBaseline =
                "middle";


            /*
             * Footer text
             */

            ctx.font =
                "italic 15px Georgia";


            ctx.fillText(
                data.footer,
                width / 2,
                height - 48
            );


            /*
             * Date
             */

            ctx.font =
                "9px Arial";


            ctx.letterSpacing =
                "2px";


            ctx.fillText(
                getFormattedDate(),
                width / 2,
                height - 22
            );


            ctx.restore();

        }


        /* =================================================
           UPDATE COUNTER
           ================================================= */

        function updateCounter() {


            if (!photoCounter) {
                return;
            }


            photoCounter.textContent =
                `${currentPhoto} / ${TOTAL_PHOTOS}`;

        }


        /* =================================================
           UPDATE INSTRUCTION
           ================================================= */

        function updateInstruction(
            message
        ) {


            if (
                captureInstruction
            ) {

                captureInstruction.textContent =
                    message;

            }

        }


        /* =================================================
           RETAKE
           ================================================= */

        retakeBtn.addEventListener(
            "click",
            async () => {


                resetSession();


                showSection(
                    cameraSection
                );


                try {

                    await startCamera();


                    captureBtn.disabled =
                        false;


                    updateInstruction(
                        "Siap untuk foto pertama?"
                    );

                } catch (
                    error
                ) {

                    console.error(
                        error
                    );


                    alert(
                        "Kamera tidak dapat digunakan."
                    );


                    showSection(
                        frameSection
                    );

                }

            }
        );


        /* =================================================
           DOWNLOAD
           ================================================= */

        downloadBtn.addEventListener(
            "click",
            () => {


                if (
                    !resultImage.src
                ) {

                    return;

                }


                const link =
                    document.createElement(
                        "a"
                    );


                link.href =
                    resultImage.src;


                link.download =
                    `snapmoment-${getDateString()}.jpg`;


                document.body.appendChild(
                    link
                );


                link.click();


                document.body.removeChild(
                    link
                );

            }
        );


        /* =================================================
           FRAME BACK
           ================================================= */

        frameBackBtn.addEventListener(
            "click",
            () => {

                stopCamera();

                showSection(
                    homeSection
                );

            }
        );


        /* =================================================
           CAMERA BACK
           ================================================= */

        cameraBackBtn.addEventListener(
            "click",
            () => {

                stopCamera();

                resetSession();

                showSection(
                    frameSection
                );

            }
        );


        /* =================================================
           SHOW SECTION
           ================================================= */

        function showSection(
            section
        ) {


            const sections = [

                homeSection,

                frameSection,

                cameraSection,

                resultSection

            ];


            sections.forEach(
                item => {


                    if (
                        item ===
                        section
                    ) {

                        item.classList.remove(
                            "hidden"
                        );

                    } else {

                        item.classList.add(
                            "hidden"
                        );

                    }

                }
            );

        }


        /* =================================================
           DATE
           ================================================= */

        function getDateString() {


            const now =
                new Date();


            const year =
                now.getFullYear();


            const month =
                String(
                    now.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                );


            const day =
                String(
                    now.getDate()
                ).padStart(
                    2,
                    "0"
                );


            const hour =
                String(
                    now.getHours()
                ).padStart(
                    2,
                    "0"
                );


            const minute =
                String(
                    now.getMinutes()
                ).padStart(
                    2,
                    "0"
                );


            const second =
                String(
                    now.getSeconds()
                ).padStart(
                    2,
                    "0"
                );


            return (
                `${year}${month}${day}-` +
                `${hour}${minute}${second}`
            );

        }


        /* =================================================
           FORMATTED DATE
           ================================================= */

        function getFormattedDate() {


            const now =
                new Date();


            const day =
                String(
                    now.getDate()
                ).padStart(
                    2,
                    "0"
                );


            const month =
                String(
                    now.getMonth() + 1
                ).padStart(
                    2,
                    "0"
                );


            const year =
                now.getFullYear();


            return `${day} · ${month} · ${year}`;

        }


        /* =================================================
           CLEANUP
           ================================================= */

        window.addEventListener(
            "beforeunload",
            () => {

                stopCamera();

            }
        );


    }
);