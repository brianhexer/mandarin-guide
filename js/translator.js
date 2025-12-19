document.addEventListener('DOMContentLoaded', () => {
    const translateBtn = document.getElementById('translate-btn');
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const pinyinOutput = document.getElementById('pinyin-output');
    const speakBtn = document.getElementById('speak-btn');

    // Mock Dictionary for Demo
    const dictionary = {
        'hello': { zh: '你好', pinyin: 'Nǐ hǎo' },
        'goodbye': { zh: '再見', pinyin: 'Zàijiàn' },
        'thank you': { zh: '謝謝', pinyin: 'Xièxiè' },
        'teacher': { zh: '老師', pinyin: 'Lǎoshī' },
        'student': { zh: '學生', pinyin: 'Xuéshēng' },
        'love': { zh: '愛', pinyin: 'Ài' }
    };

    if (translateBtn) {
        translateBtn.addEventListener('click', () => {
            const input = sourceText.value.toLowerCase().trim();

            // Simple lookup
            if (dictionary[input]) {
                targetText.value = dictionary[input].zh;
                pinyinOutput.textContent = dictionary[input].pinyin;
            } else {
                targetText.value = "Translation API Unavailable";
                pinyinOutput.textContent = "Demo Mode";
            }
        });
    }

    if (speakBtn) {
        speakBtn.addEventListener('click', () => {
            const text = targetText.value;
            if (text && window.speechSynthesis) {
                const ut = new SpeechSynthesisUtterance(text);
                ut.lang = 'zh-CN';
                window.speechSynthesis.speak(ut);
            }
        });
    }
});
