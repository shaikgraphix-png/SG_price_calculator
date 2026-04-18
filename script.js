// Global state for Stickers
let orderData = {
    unit: 'mm',
    length: null,
    width: null,
    quantity: null,
    hasDesign: null,
    paperType: null,
    lamination: null, // 'matte' or 'glossy'
    stickersPerSheet: null,
    stickersPerRow: null,
    rows: null,
    sheetsRequired: null,
    totalCost: null,
    wastageSheets: 0,
    sizeLimitAlertShown: false
};

// Global state for Business Cards
let bcOrderData = {
    unit: 'mm',
    length: null,
    width: null,
    quantity: null,
    hasDesign: null,
    paperType: null,
    printSide: null, // 'single' or 'front-back' - must be selected by customer
    lamination: null, // 'matte' or 'glossy'
    laminationSelected: false, // Track if lamination has been selected (even if "None")
    cardsPerSheet: null,
    cardsPerRow: null,
    rows: null,
    sheetsRequired: null,
    totalCost: null,
    wastageSheets: 0,
    sizeLimitAlertShown: false
};

// Paper pricing for Stickers
const paperPricing = {
    art: { 
        first: 100, 
        addon: 85, 
        name: 'Artsticker',
        description: 'Our 17.5 x 11.5 inch matte lamination sticker sheets with digital print are made for those who want a sleek, non-glossy look. Print anything from logos and illustrations to text and icons in any size, shape, or style. We precision-cut each design so it\'s ready to peel and stick whenever you like.',
        features: [
            'Smooth Matte Finish - No glare, just style',
            'High-Quality Digital Print - Crisp, vibrant, and detailed',
            'Any Design. Any Shape. Any Size.',
            'Durable & Scratch-Resistant',
            'Peel & Stick Anywhere - Bottles, boxes, laptops, packaging, and more',
            'Professional Look - Perfect for branding, product labels, and creatives',
            'Just peel, stick, and stand out.'
        ]
    },
    synthetic: { 
        first: 180, 
        addon: 130, 
        name: 'Synthetic',
        description: 'Premium synthetic sticker sheets with matte finish and high-quality digital printing. Perfect for professional branding and product labeling.',
        features: [
            'Smooth Matte Finish - No glare, just style',
            'High-Quality Digital Print - Crisp, vibrant, and detailed',
            'Any Design. Any Shape. Any Size.',
            'Durable & Scratch-Resistant',
            'Peel & Stick Anywhere - Bottles, boxes, laptops, packaging, and more',
            'Professional Look - Perfect for branding, product labels, and creatives'
        ]
    },
    transparent: { 
        first: 180, 
        addon: 130, 
        name: 'Transparent',
        description: 'Crystal-clear transparent sticker sheets with water-resistant properties. Perfect for windows, glass surfaces, and transparent applications.',
        features: [
            'Crystal-Clear Finish - See-through quality',
            'Water-Resistant - Perfect for outdoor use',
            'High-Quality Digital Print - Crisp, vibrant, and detailed',
            'Durable & Scratch-Resistant',
            'Peel & Stick Anywhere - Windows, glass, bottles, and more',
            'Professional Look - Perfect for branding and product labels'
        ]
    }
};

// Front & Back pricing per sheet (add-on cost)
const frontBackPricing = {
    '100gsm': 13,
    '130gsm': 15,
    '170gsm': 15,
    '250gsm': 15,
    '300gsm': 15,
    'ivory': 15,
    'linen': 20,
    'linen-ivory': 20
};

// Lamination descriptions
const laminationDescriptions = {
    'matte': {
        name: 'Matte Lamination',
        description: 'Matte lamination gives a smooth, non-glossy finish with an elegant and premium look. It reduces reflections and fingerprints, making it ideal for visiting cards, brochures, and premium prints.'
    },
    'glossy': {
        name: 'Glossy Lamination',
        description: 'Glossy lamination provides a shiny and vibrant finish that enhances colors and sharpness. It is best suited for promotional materials where brightness and visual impact are important.'
    }
};

const stickerRecommendations = {
    synthetic: {
        title: 'Recommended: Synthetic Sticker',
        points: [
            '100% waterproof & oil-resistant',
            'Doesn\'t tear or fade easily',
            'Perfect for product labels, packaging, outdoor use'
        ],
        footer: 'Choose this if you want durability and a premium finish.'
    },
    transparent: {
        title: 'Recommended: Transparent Sticker',
        points: [
            'Clean, no-background look',
            'Blends seamlessly on glass/plastic',
            'Works best with simple, bold designs',
            'Not suitable for light or complex designs (they may not be visible clearly)'
        ],
        footer: 'Choose this for a modern, "printed directly on surface" effect.'
    },
    art: {
        title: 'Recommended: Art Sticker',
        points: [
            'Cost-effective for bulk orders',
            'Good print quality for general use',
            'Ideal for short-term or indoor applications',
            'Not waterproof or long-lasting'
        ],
        footer: 'Ideal for basic usage where durability is not required.'
    }
};

const bcRecommendations = {
    '100gsm': {
        title: 'Recommended: 100 GSM Art Paper',
        points: [
            'Smooth surface with good print clarity',
            'Lightweight and flexible',
            'Ideal for flyers, brochures, and inserts',
            'Not suitable for premium or rigid applications'
        ],
        footer: 'Choose this for cost-effective, high-volume printing.'
    },
    '130gsm': {
        title: 'Recommended: 130 GSM Art Paper',
        points: [
            'Smooth surface with good print clarity',
            'Lightweight and flexible',
            'Ideal for flyers, brochures, and inserts',
            'Not suitable for premium or rigid applications'
        ],
        footer: 'Choose this for cost-effective, high-volume printing.'
    },
    '170gsm': {
        title: 'Recommended: 170 GSM Art Paper',
        points: [
            'Smooth surface with good print clarity',
            'Lightweight and flexible',
            'Ideal for flyers, brochures, and inserts',
            'Not suitable for premium or rigid applications'
        ],
        footer: 'Choose this for cost-effective, high-volume printing.'
    },
    '250gsm': {
        title: 'Recommended: 250 GSM Art Board',
        points: [
            'Strong and sturdy feel',
            'High-quality print finish',
            'Suitable for business cards, covers, and postcards'
        ],
        footer: 'A balanced choice for quality and affordability.'
    },
    '300gsm': {
        title: 'Recommended: 300 GSM Art Board',
        points: [
            'Thick, rigid, and durable',
            'Premium look and feel',
            'Ideal for luxury cards, invitations, and packaging inserts'
        ],
        footer: 'Choose this for a high-end, professional impression.'
    },
    ivory: {
        title: 'Recommended: Ivory Board',
        points: [
            'Smooth, slightly warm white tone',
            'Excellent for writing and printing',
            'Commonly used for visiting cards and official prints'
        ],
        footer: 'Best for clean, minimal, and professional designs.'
    },
    linen: {
        title: 'Recommended: Linen Texture Paper',
        points: [
            'Subtle fabric-like texture',
            'Adds depth and elegance to designs',
            'Ideal for invitations and premium stationery',
            'Fine details may not appear as sharp due to texture'
        ],
        footer: 'Choose this for a classy and tactile finish.'
    },
    'linen-ivory': {
        title: 'Recommended: Linen Ivory Board',
        points: [
            'Combines linen texture with a warm ivory shade',
            'Rich and sophisticated appearance',
            'Perfect for wedding cards and luxury prints'
        ],
        footer: 'Best for elegant and traditional designs.'
    }
};

// Paper pricing for Artboard/Artpaper Printing
const bcPaperPricing = {
    '100gsm': {
        first: 100,
        addon: 55,
        name: '100 GSM Art Paper',
        description: 'Our 17.5 × 11.5 inch 100 GSM art paper is lightweight and smooth, designed for cost-effective and high-volume printing.',
        features: [
            'Smooth Paper Finish',
            'Ideal for flyers, inserts & promotional prints'
        ]
    },
    '130gsm': {
        first: 100,
        addon: 60,
        name: '130 GSM Art Paper',
        description: 'Our 17.5 × 11.5 inch 130 GSM art paper offers better thickness with crisp digital print quality.',
        features: [
            'Smooth Surface with Better Strength',
            'Ideal for labels, branding & everyday prints'
        ]
    },
    '170gsm': {
        first: 100,
        addon: 60,
        name: '170 GSM Art Paper',
        description: 'Our 17.5 × 11.5 inch 170 GSM art paper delivers a stronger, more durable feel with sharp print clarity.',
        features: [
            'Premium Thickness',
            'Ideal for product inserts & professional branding'
        ]
    },
    '250gsm': {
        first: 130,
        addon: 80,
        name: '250 GSM Art Board',
        description: 'Our 17.5 × 11.5 inch 250 GSM art board provides a sturdy, premium base for high-quality prints.',
        features: [
            'Thick & Durable Board',
            'Ideal for packaging, tags & display use'
        ]
    },
    '300gsm': {
        first: 130,
        addon: 80,
        name: '300 GSM Art Board',
        description: 'Our 17.5 × 11.5 inch 300 GSM art board offers extra strength with a bold, premium appearance.',
        features: [
            'Extra Thick & Sturdy',
            'Ideal for luxury packaging & premium cards'
        ]
    },
    'ivory': {
        first: 150,
        addon: 100,
        name: 'Ivory Board',
        description: 'Our 17.5 × 11.5 inch ivory board features a smooth off-white tone for a clean and elegant finish.',
        features: [
            'Smooth Ivory Finish',
            'Ideal for premium packaging & branding'
        ]
    },
    'linen': {
        first: 150,
        addon: 105,
        name: 'Linen Texture',
        description: 'Our 17.5 × 11.5 inch linen texture paper adds a unique textured feel for a refined look.',
        features: [
            'Premium Linen Texture',
            'Ideal for invitations & creative branding'
        ]
    },
    'linen-ivory': {
        first: 150,
        addon: 105,
        name: 'Linen Ivory',
        description: 'Our 17.5 × 11.5 inch linen ivory paper combines a rich linen texture with an elegant ivory tone, creating a luxurious and premium printing experience.',
        features: [
            'Linen Textured Ivory Finish',
            'Ideal for luxury branding, invitations & cards'
        ]
    }
};

// Paper size in inches (printing area - converted to mm for calculations)
const PAPER_WIDTH_INCH = 17.5;
const PAPER_HEIGHT_INCH = 11.5;
const SPACING_MM = 2;

// Convert inches to mm
function inchToMm(inch) {
    return inch * 25.4;
}

// Convert mm to inches
function mmToInch(mm) {
    return mm / 25.4;
}

// Convert cm to mm
function cmToMm(cm) {
    return cm * 10;
}

function convertToMm(value, unit) {
    if (unit === 'inch') return inchToMm(value);
    if (unit === 'cm') return cmToMm(value);
    return value;
}

function getUnitDisplayName(unit) {
    const names = {
        mm: 'Millimeters',
        cm: 'Centimeters',
        inch: 'Inches'
    };
    return names[unit] || unit;
}

function getWastageSheets(sheetCount) {
    return sheetCount <= 50 ? 3 : 5;
}

function exceedsPaperSizeLimit(length, width, unit) {
    if (!(length > 0 && width > 0)) return false;
    const lengthInches = unit === 'inch' ? length : (unit === 'cm' ? length / 2.54 : mmToInch(length));
    const widthInches = unit === 'inch' ? width : (unit === 'cm' ? width / 2.54 : mmToInch(width));

    const fitsPortrait = lengthInches <= 13 && widthInches <= 19;
    const fitsLandscape = lengthInches <= 19 && widthInches <= 13;
    return !(fitsPortrait || fitsLandscape);
}

function maybeShowSizeLimitPopup(state) {
    if (state.sizeLimitAlertShown) return;
    state.sizeLimitAlertShown = true;
    alert('Selected Size Exceeds Limit\nThe chosen design size is larger than our maximum supported paper size (13 × 19 inches).\nPlease select a smaller size to proceed.');
}

function formatEstimatedPrice(value) {
    return typeof value === 'number' ? Math.round(value) : value;
}

function getExpertSuggestion(orderType) {
    const whatsappNumber = '919042251453';
    const data = orderType === 'business-card' ? bcOrderData : orderData;

    if (!data || !data.paperType || !data.length || !data.width || !data.quantity) return;

    const productName = orderType === 'business-card'
        ? bcPaperPricing[data.paperType].name
        : paperPricing[data.paperType].name;
    const estimatedPrice = formatEstimatedPrice(data.finalTotal || data.totalCost);
    const sizeText = `${data.length} ${getUnitDisplayName(data.unit)} × ${data.width} ${getUnitDisplayName(data.unit)}`;

    const message = `Hi, I checked your pricing calculator. I need help with my order.
Product: ${productName}
Size: ${sizeText}
Quantity: ${data.quantity}
Estimated Price: ₹${estimatedPrice}
Please guide me with the best option.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
}

// SG Assistant (AI) - Q&A based helper
const SG_ASSISTANT_WHATSAPP = '919042251453';
const SG_ASSISTANT_CONTACT_LINE = 'Do you also need design support or printing assistance?';
const SG_ASSISTANT_REVIEW_LINE = 'If this helped, please consider leaving us a Google review.';
let sgaiUnreadCount = 0;
let sgaiReturnPromptShown = false;

const sgaiMaterialKnowledge = {
    synthetic: {
        title: 'Synthetic Sticker',
        durability: 'Waterproof, oil/moisture resistant, tear-resistant, strong adhesion, long lifespan.',
        bestFor: 'Outdoor labels, product packaging, cosmetic/food containers, long-term use.',
        finish: 'Durable premium utility finish.',
        note: 'Not a natural paper feel; can leave glue marks on removal.',
        pricing: `₹${paperPricing.synthetic.first} first sheet, ₹${paperPricing.synthetic.addon} additional sheets`
    },
    transparent: {
        title: 'Transparent (Clear) Sticker',
        durability: 'Good for clean branding, but less suitable for harsh outdoor exposure.',
        bestFor: 'Glass branding, bottles, logo stickers, transparent packaging look.',
        finish: 'Clean no-background modern finish.',
        note: 'Light colors may fade on clear base; avoid rough/weather-heavy use.',
        pricing: `₹${paperPricing.transparent.first} first sheet, ₹${paperPricing.transparent.addon} additional sheets`
    },
    art: {
        title: 'Art Sticker',
        durability: 'Cost-effective, good print quality, best for indoor/short-term use.',
        bestFor: 'Box labels, branding stickers, dry-product labels, promotional stickers.',
        finish: 'Smooth aesthetic paper finish with strong color output.',
        note: 'Not waterproof or long-lasting in outdoor/moist/oily environments.',
        pricing: `₹${paperPricing.art.first} first sheet, ₹${paperPricing.art.addon} additional sheets`
    }
};

function toggleSGAssistant() {
    const widget = document.getElementById('sgai-widget');
    const isOpen = widget.style.display !== 'none';
    widget.style.display = isOpen ? 'none' : 'flex';
    if (!isOpen) {
        sgaiInitIfNeeded();
        setTimeout(() => {
            const input = document.getElementById('sgai-input');
            if (input) input.focus();
        }, 50);
    }
}

function sgaiSetUnreadIndicator() {
    const indicator = document.getElementById('sgai-new-indicator');
    if (!indicator) return;
    indicator.style.display = sgaiUnreadCount > 0 ? 'inline-block' : 'none';
}

function sgaiClearUnreadIndicator() {
    sgaiUnreadCount = 0;
    sgaiSetUnreadIndicator();
}

function sgaiInitIfNeeded() {
    const messages = document.getElementById('sgai-messages');
    if (messages.dataset.initialized === 'true') return;
    messages.dataset.initialized = 'true';
    sgaiBotSay('Hi 👋 Need help with printing price or choosing materials?', [
        { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
        { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
        { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
    ]);
}

function sgaiHandleKeydown(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        sgaiSend();
    }
}

function sgaiSend() {
    const input = document.getElementById('sgai-input');
    const text = (input.value || '').trim();
    if (!text) return;
    input.value = '';
    sgaiUserSay(text);
    setTimeout(() => sgaiRoute(text), 350);
}

function sgaiUserSay(text) {
    const messages = document.getElementById('sgai-messages');
    const div = document.createElement('div');
    div.className = 'sgai-bubble user';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    sgaiRenderQuickActions([]);
}

function sgaiBotSay(text, quickActions = []) {
    const messages = document.getElementById('sgai-messages');
    const div = document.createElement('div');
    div.className = 'sgai-bubble bot';
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    sgaiRenderQuickActions(quickActions);

    const widget = document.getElementById('sgai-widget');
    if (widget && widget.style.display === 'none') {
        sgaiUnreadCount += 1;
        sgaiSetUnreadIndicator();
    }
}

function sgaiRenderQuickActions(actions) {
    const container = document.getElementById('sgai-quick-actions');
    container.innerHTML = '';
    actions.forEach(a => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = a.label;
        btn.onclick = a.action;
        container.appendChild(btn);
    });
}

function sgaiOpenWhatsAppWithQuote() {
    let message = 'Hi, I got a price from your website. Can you confirm the final quote?';
    const stickerQuote = orderData && orderData.paperType && orderData.quantity && (orderData.finalTotal || orderData.totalCost);
    const bcQuote = bcOrderData && bcOrderData.paperType && bcOrderData.quantity && (bcOrderData.finalTotal || bcOrderData.totalCost);

    if (stickerQuote) {
        message += `\n\nProduct: ${paperPricing[orderData.paperType].name}\nSize: ${orderData.length} ${getUnitDisplayName(orderData.unit)} × ${orderData.width} ${getUnitDisplayName(orderData.unit)}\nQuantity: ${orderData.quantity}\nEstimated Price: ₹${formatEstimatedPrice(orderData.finalTotal || orderData.totalCost)}`;
    } else if (bcQuote) {
        message += `\n\nProduct: ${bcPaperPricing[bcOrderData.paperType].name}\nSize: ${bcOrderData.length} ${getUnitDisplayName(bcOrderData.unit)} × ${bcOrderData.width} ${getUnitDisplayName(bcOrderData.unit)}\nQuantity: ${bcOrderData.quantity}\nEstimated Price: ₹${formatEstimatedPrice(bcOrderData.finalTotal || bcOrderData.totalCost)}`;
    }

    window.open(`https://wa.me/${SG_ASSISTANT_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank');
}

function sgaiResolvedReply(text, quickActions = []) {
    sgaiBotSay(`${text}\n${SG_ASSISTANT_REVIEW_LINE}`, quickActions);
}

function sgaiReplySingleBestMaterial(materialKey, reasonLine) {
    const material = sgaiMaterialKnowledge[materialKey];
    if (!material) return;
    sgaiResolvedReply(`${reasonLine}\nBest material: ${material.title}\nDurability: ${material.durability}\nUsage: ${material.bestFor}\nFinish: ${material.finish}\nPricing: ${material.pricing}\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
        { label: 'Open Stickers', action: () => selectOption('stickers') },
        { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
    ]);
}

function sgaiBuildPricingReply(text) {
    if (text.includes('art sticker')) {
        return `Art Sticker pricing starts at ₹${paperPricing.art.first} (first sheet) and ₹${paperPricing.art.addon} for additional sheets.`;
    }
    if (text.includes('synthetic')) {
        return `Synthetic Sticker pricing starts at ₹${paperPricing.synthetic.first} (first sheet) and ₹${paperPricing.synthetic.addon} for additional sheets.`;
    }
    if (text.includes('transparent') || text.includes('clear sticker')) {
        return `Transparent Sticker pricing starts at ₹${paperPricing.transparent.first} (first sheet) and ₹${paperPricing.transparent.addon} for additional sheets.`;
    }
    if (text.includes('100 gsm')) {
        return `100 GSM Art Paper pricing starts at ₹${bcPaperPricing['100gsm'].first} (first sheet) and ₹${bcPaperPricing['100gsm'].addon} for additional sheets.`;
    }
    if (text.includes('130 gsm')) {
        return `130 GSM Art Paper pricing starts at ₹${bcPaperPricing['130gsm'].first} (first sheet) and ₹${bcPaperPricing['130gsm'].addon} for additional sheets.`;
    }
    if (text.includes('170 gsm')) {
        return `170 GSM Art Paper pricing starts at ₹${bcPaperPricing['170gsm'].first} (first sheet) and ₹${bcPaperPricing['170gsm'].addon} for additional sheets.`;
    }
    if (text.includes('250 gsm')) {
        return `250 GSM Art Board pricing starts at ₹${bcPaperPricing['250gsm'].first} (first sheet) and ₹${bcPaperPricing['250gsm'].addon} for additional sheets.`;
    }
    if (text.includes('300 gsm')) {
        return `300 GSM Art Board pricing starts at ₹${bcPaperPricing['300gsm'].first} (first sheet) and ₹${bcPaperPricing['300gsm'].addon} for additional sheets.`;
    }
    if (text.includes('ivory')) {
        return `Ivory Board pricing starts at ₹${bcPaperPricing.ivory.first} (first sheet) and ₹${bcPaperPricing.ivory.addon} for additional sheets.`;
    }
    if (text.includes('linen ivory')) {
        return `Linen Ivory pricing starts at ₹${bcPaperPricing['linen-ivory'].first} (first sheet) and ₹${bcPaperPricing['linen-ivory'].addon} for additional sheets.`;
    }
    if (text.includes('linen')) {
        return `Linen Texture pricing starts at ₹${bcPaperPricing.linen.first} (first sheet) and ₹${bcPaperPricing.linen.addon} for additional sheets.`;
    }
    return null;
}

function sgaiRoute(rawText) {
    const text = rawText.toLowerCase();

    const pricingReply = sgaiBuildPricingReply(text);
    if (pricingReply && (text.includes('price') || text.includes('cost') || text.includes('pricing') || text.includes('rate'))) {
        sgaiResolvedReply(`${pricingReply}\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    // Greeting handling
    if (/^(hi|hello|hey|how are you)\b/.test(text) || text === 'hi' || text === 'hello' || text === 'hey') {
        sgaiResolvedReply(`Hello 👋\nHow can I assist you today? You can calculate pricing, choose materials, or get order support.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    // Strict requirement-based material matching (single best recommendation)
    if (text.includes('outdoor') || text.includes('waterproof') || text.includes('rain') || text.includes('durable')) {
        sgaiReplySingleBestMaterial('synthetic', 'Based on your requirement (outdoor/waterproof durability), the most suitable option is:');
        return;
    }

    if (text.includes('glass') || text.includes('bottle') || text.includes('transparent look') || text.includes('clear look')) {
        sgaiReplySingleBestMaterial('transparent', 'Based on your requirement (glass/bottle/clear appearance), the most suitable option is:');
        return;
    }

    if (text.includes('budget') || text.includes('cheap') || text.includes('low cost') || text.includes('economy')) {
        sgaiReplySingleBestMaterial('art', 'Based on your requirement (budget/cost-focused), the most suitable option is:');
        return;
    }

    // Design support
    if ((text.includes('design') && (text.includes('provide') || text.includes('need') || text.includes('service'))) || text === 'need design') {
        sgaiResolvedReply(`Yes, we provide professional design services.\nFor exact pricing and requirements, please contact us on WhatsApp.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('start') || text.includes('how do i start')) {
        sgaiBotSay(`Start by selecting your product: Stickers or Art Paper / Art Board.\nThen follow the step-by-step inputs to get your price.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('sticker') && text.includes('calculate')) {
        sgaiBotSay(`For stickers, enter:\nSize > Quantity > Design file > Paper material > Lamination.\nThen click Calculate to view price and proceed to order.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Open Stickers', action: () => selectOption('stickers') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if ((text.includes('art') || text.includes('board') || text.includes('paper')) && text.includes('calculate')) {
        sgaiBotSay(`For Art Paper / Art Board, enter:\nSize > Quantity > Design file > Front & Back or Single Side > Paper material > Lamination.\nThen click Calculate to get your price.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Open Artboard/Artpaper', action: () => selectOption('business-card') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('after') && text.includes('calculate')) {
        sgaiBotSay(`After calculating, review the final price and proceed to place order.\nYou can also contact support for price confirmation.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('100 gsm')) {
        sgaiBotSay(`100 GSM is lightweight and budget-friendly.\nBest for high-volume flyers/handouts and temporary marketing prints.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('130 gsm')) {
        sgaiBotSay(`130 GSM gives better thickness and print quality than 100 GSM.\nBest for business flyers, brochures, menus, and regular professional prints.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('170 gsm')) {
        sgaiBotSay(`170 GSM is a premium-quality paper with stronger feel.\nBest for premium flyers, brochures, catalogs, invitations, and branding sheets.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('250 gsm')) {
        sgaiBotSay(`250 GSM Art Board is thick and durable.\nBest for business cards, postcards, tags, invitations, and cover pages.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('300 gsm')) {
        sgaiBotSay(`300 GSM is heavy and premium.\nBest for luxury cards, invitations, presentation cards, and high-end branding prints.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('ivory')) {
        sgaiBotSay(`Ivory Board is smooth, strong, and elegant.\nBest for premium packaging, visiting cards, tags, menus, and branding materials.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('linen texture')) {
        sgaiBotSay(`Linen Texture paper gives a fabric-like premium look.\nBest for luxury invitations, certificates, greeting cards, and premium menus.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('linen ivory')) {
        sgaiBotSay(`Linen Ivory combines warm ivory tone with subtle texture.\nBest for wedding cards, certificates, premium stationery, and elegant menus.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('clear sticker') || text.includes('transparent sticker')) {
        sgaiBotSay(`Clear sticker gives a clean transparent look.\nBest for glass branding, bottle labels, minimal logo stickers, and premium packaging.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('synthetic')) {
        sgaiBotSay(`Synthetic sticker is waterproof, tear-resistant, and durable.\nBest for outdoor labels, product packaging, food/cosmetic containers, and long-lasting use.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('art sticker')) {
        sgaiBotSay(`Art sticker is a cost-effective paper sticker for indoor use.\nBest for promotional stickers, box labels, logos, and decorative branding.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Recommend Material', action: () => sgaiRoute('recommend material') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('matte') && text.includes('gloss')) {
        sgaiBotSay(`Matte: non-shiny, premium, easy readability.\nGloss: shiny, vibrant, eye-catching.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('matte lamination')) {
        sgaiBotSay(`Matte lamination is a non-glossy protective finish.\nBest for business cards, premium packaging, brochures, and luxury branding.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }
    if (text.includes('gloss lamination')) {
        sgaiBotSay(`Gloss lamination is a shiny protective finish.\nBest for flyers, posters, product labels, and bright marketing materials.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('who is') || text.includes('what is shaikgraphix')) {
        sgaiBotSay(`ShaikGraphix is a graphic design and printing service brand.\nWe create professional designs and deliver high-quality printing solutions for businesses and individuals.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('service')) {
        sgaiBotSay(`We provide end-to-end design and printing services:\nBusiness cards, flyers, posters, brochures, packaging, labels, stickers, branding, and rigid box design.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('website about') || text.includes('what is this website')) {
        sgaiBotSay(`This website is a printing price calculator and order support system.\nIt helps you calculate cost, choose materials, and place/confirm orders quickly.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    if (text.includes('contact details') || text.includes('contact info') || text.includes('number')) {
        sgaiResolvedReply(`You can contact us on WhatsApp: +91 90422 51453\nOr visit: https://shaikgraphix.myportfolio.com/`, [
            { label: 'Continue on WhatsApp', action: () => sgaiOpenWhatsAppWithQuote() }
        ]);
        return;
    }

    if (text.includes('whatsapp') || text.includes('contact')) {
        sgaiBotSay('You can contact us directly on WhatsApp for quick support, final quote confirmation, and order help.', [
            { label: 'Continue on WhatsApp', action: () => sgaiOpenWhatsAppWithQuote() }
        ]);
        return;
    }

    if (text.includes('recommend material') || text.includes('recommend')) {
        sgaiResolvedReply(`To recommend the exact material correctly, share your primary use in one line.\nExample: outdoor label / glass bottle / budget indoor / premium visiting card.\nI will give one best-fit recommendation with pricing and usage guidance.`, [
            { label: 'Outdoor Label', action: () => sgaiRoute('outdoor waterproof sticker') },
            { label: 'Glass/Bottle', action: () => sgaiRoute('clear look bottle label') },
            { label: 'Budget Indoor', action: () => sgaiRoute('budget sticker') }
        ]);
        return;
    }

    if (text.includes('calculate price') || text.includes('price')) {
        sgaiBotSay(`Enter these details in the calculator to get your price.\nStickers: Size > Quantity > Design file > Paper > Lamination.\nArtboard/Artpaper: Size > Quantity > Design > Side > Paper > Lamination.\nProceed to calculate your price or contact us on WhatsApp for exact pricing.\n${SG_ASSISTANT_CONTACT_LINE}`, [
            { label: 'Open Stickers', action: () => selectOption('stickers') },
            { label: 'Open Artboard/Artpaper', action: () => selectOption('business-card') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
        return;
    }

    sgaiResolvedReply(`Based on your query, I assume you need practical guidance for printing execution.\nPlease share: product type, where it will be used (indoor/outdoor), and budget or finish preference.\nI will provide one direct best-fit recommendation with pricing and next steps.`, [
        { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
        { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
    ]);
}

document.addEventListener('visibilitychange', function() {
    const widget = document.getElementById('sgai-widget');
    if (!widget) return;
    if (!document.hidden && widget.style.display === 'none' && !sgaiReturnPromptShown) {
        sgaiReturnPromptShown = true;
        sgaiBotSay('Welcome back. If you have a new question, I can help with pricing, materials, and order support.', [
            { label: 'Calculate Price', action: () => sgaiRoute('calculate price') },
            { label: 'Contact on WhatsApp', action: () => sgaiRoute('whatsapp') }
        ]);
    }
});

// Select option from landing page
function selectOption(option) {
    if (option === 'stickers') {
        document.getElementById('landing-page').classList.remove('active');
        document.getElementById('stickers-page').classList.add('active');
    } else if (option === 'business-card') {
        document.getElementById('landing-page').classList.remove('active');
        document.getElementById('business-card-page').classList.add('active');
    }
}

// Go back to landing page
function goBack() {
    document.getElementById('stickers-page').classList.remove('active');
    document.getElementById('business-card-page').classList.remove('active');
    document.getElementById('landing-page').classList.add('active');
    resetStickerData();
    resetBCData();
}

// Reset sticker data
function resetStickerData() {
    orderData = {
        unit: 'mm',
        length: null,
        width: null,
        quantity: null,
        hasDesign: null,
        paperType: null,
        lamination: null,
        stickersPerSheet: null,
        stickersPerRow: null,
        rows: null,
        sheetsRequired: null,
        totalCost: null,
        wastageSheets: 0,
        sizeLimitAlertShown: false
    };
    document.getElementById('length').value = '';
    document.getElementById('width').value = '';
    document.getElementById('quantity').value = '';
    document.getElementById('paper-format').value = '';
    document.getElementById('lamination').value = '';
    document.getElementById('size-unit').value = 'mm';
    document.getElementById('lamination').disabled = false;
    document.getElementById('lamination-unavailable-message').style.display = 'none';
    document.getElementById('product-details').style.display = 'none';
    document.getElementById('lamination-details').style.display = 'none';
    document.getElementById('btn-view-lamination-details').style.display = 'none';
    document.getElementById('pricing-info').style.display = 'none';
    document.getElementById('btn-calculate').style.display = 'none';
    document.getElementById('layout-info-section').style.display = 'none';
    document.getElementById('cost-breakdown-section').style.display = 'none';
    document.getElementById('action-buttons').style.display = 'none';
    document.getElementById('btn-has-design').classList.remove('active');
    document.getElementById('btn-no-design').classList.remove('active');
    document.getElementById('design-file-error').textContent = '';
    document.getElementById('paper-recommendation').style.display = 'none';
    document.getElementById('expert-help-section').style.display = 'none';
    setStickerUnit('mm');
}

// Reset business card data
function resetBCData() {
    bcOrderData = {
        unit: 'mm',
        length: null,
        width: null,
        quantity: null,
        hasDesign: null,
        paperType: null,
        printSide: null,
        lamination: null,
        laminationSelected: false,
        cardsPerSheet: null,
        cardsPerRow: null,
        rows: null,
        sheetsRequired: null,
        totalCost: null,
        wastageSheets: 0,
        sizeLimitAlertShown: false
    };
    document.getElementById('bc-length').value = '';
    document.getElementById('bc-width').value = '';
    document.getElementById('bc-quantity').value = '';
    document.getElementById('bc-paper-format').value = '';
    document.getElementById('bc-size-unit').value = 'mm';
    document.getElementById('bc-product-details').style.display = 'none';
    document.getElementById('bc-pricing-info').style.display = 'none';
    document.getElementById('bc-btn-calculate').style.display = 'none';
    document.getElementById('bc-layout-info-section').style.display = 'none';
    document.getElementById('bc-cost-breakdown-section').style.display = 'none';
    document.getElementById('bc-action-buttons').style.display = 'none';
    document.getElementById('bc-btn-has-design').classList.remove('active');
    document.getElementById('bc-btn-no-design').classList.remove('active');
    document.getElementById('bc-btn-single-side').classList.remove('active');
    document.getElementById('bc-btn-front-back').classList.remove('active');
    document.getElementById('bc-lamination').value = '';
    document.getElementById('bc-lamination').disabled = false;
    document.getElementById('bc-lamination-unavailable-message').style.display = 'none';
    bcOrderData.lamination = null;
    document.getElementById('bc-lamination-details').style.display = 'none';
    document.getElementById('bc-btn-view-lamination-details').style.display = 'none';
    document.getElementById('bc-paper-recommendation').style.display = 'none';
    document.getElementById('bc-expert-help-section').style.display = 'none';
    setBCUnit('mm');
}

// Set unit for stickers
function setStickerUnit(unit) {
    orderData.unit = unit;
    const unitDisplayName = getUnitDisplayName(unit);
    document.getElementById('unit-label-length').textContent = unitDisplayName;
    document.getElementById('unit-label-width').textContent = unitDisplayName;
    validateDimensions();
}

// Set unit for business cards
function setBCUnit(unit) {
    bcOrderData.unit = unit;
    const unitDisplayName = getUnitDisplayName(unit);
    document.getElementById('bc-unit-label-length').textContent = unitDisplayName;
    document.getElementById('bc-unit-label-width').textContent = unitDisplayName;
    validateBCDimensions();
}

function updateStickerCalculateButton() {
    const canCalculate = orderData.paperType && orderData.length && orderData.width && orderData.quantity && orderData.lamination && orderData.hasDesign !== null;
    if (canCalculate) {
        document.getElementById('btn-calculate').style.display = 'block';
    } else {
        document.getElementById('btn-calculate').style.display = 'none';
    }
    updateStickerDesignFileError();
}

function updateStickerDesignFileError() {
    const errorEl = document.getElementById('design-file-error');
    const allCoreFieldsSelected = orderData.paperType && orderData.length && orderData.width && orderData.quantity && orderData.lamination;
    if (allCoreFieldsSelected && orderData.hasDesign === null) {
        errorEl.textContent = 'Please confirm design file before calculating price';
    } else {
        errorEl.textContent = '';
    }
}

function updateBCCalculateButton() {
    if (bcOrderData.paperType && bcOrderData.length && bcOrderData.width && bcOrderData.quantity && bcOrderData.hasDesign !== null && bcOrderData.printSide && bcOrderData.laminationSelected) {
        document.getElementById('bc-btn-calculate').style.display = 'block';
    } else {
        document.getElementById('bc-btn-calculate').style.display = 'none';
    }
}

function applyStickerLaminationRules() {
    const laminationSelect = document.getElementById('lamination');
    const messageEl = document.getElementById('lamination-unavailable-message');
    const laminationBlocked = orderData.paperType === 'synthetic' || orderData.paperType === 'transparent';

    if (laminationBlocked) {
        laminationSelect.value = 'none';
        laminationSelect.disabled = true;
        orderData.lamination = 'none';
        messageEl.style.display = 'block';
        document.getElementById('lamination-details').style.display = 'none';
        document.getElementById('btn-view-lamination-details').style.display = 'none';
    } else {
        laminationSelect.disabled = false;
        messageEl.style.display = 'none';
        if (laminationSelect.value === 'none') {
            laminationSelect.value = '';
            orderData.lamination = null;
        }
    }

    updateStickerCalculateButton();
}

function updateStickerRecommendation(paperType) {
    const recommendationBox = document.getElementById('paper-recommendation');
    if (!paperType || !stickerRecommendations[paperType]) {
        recommendationBox.style.display = 'none';
        return;
    }

    const recommendation = stickerRecommendations[paperType];
    document.getElementById('paper-recommendation-title').textContent = recommendation.title;
    const pointsList = document.getElementById('paper-recommendation-points');
    pointsList.innerHTML = '';
    recommendation.points.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        pointsList.appendChild(li);
    });
    document.getElementById('paper-recommendation-footer').textContent = recommendation.footer;
    recommendationBox.style.display = 'block';
}

function applyBCLaminationRules() {
    const laminationSelect = document.getElementById('bc-lamination');
    const messageEl = document.getElementById('bc-lamination-unavailable-message');
    const laminationBlocked = ['ivory', 'linen', 'linen-ivory'].includes(bcOrderData.paperType);

    if (laminationBlocked) {
        laminationSelect.value = 'none';
        laminationSelect.disabled = true;
        bcOrderData.lamination = null;
        bcOrderData.laminationSelected = true;
        messageEl.style.display = 'block';
        document.getElementById('bc-lamination-details').style.display = 'none';
        document.getElementById('bc-btn-view-lamination-details').style.display = 'none';
    } else {
        laminationSelect.disabled = false;
        messageEl.style.display = 'none';
        if (laminationSelect.value === 'none') {
            laminationSelect.value = '';
            bcOrderData.lamination = null;
            bcOrderData.laminationSelected = false;
        }
    }

    updateBCCalculateButton();
}

// Validate dimensions for stickers
function validateDimensions() {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    
    if (length > 0 && width > 0) {
        orderData.length = length;
        orderData.width = width;
        if (exceedsPaperSizeLimit(length, width, orderData.unit)) {
            maybeShowSizeLimitPopup(orderData);
            orderData.length = null;
            orderData.width = null;
            document.getElementById('length').value = '';
            document.getElementById('width').value = '';
        } else {
            orderData.sizeLimitAlertShown = false;
        }
    } else {
        orderData.length = null;
        orderData.width = null;
        orderData.sizeLimitAlertShown = false;
    }
    
    updateStickerCalculateButton();
}

// Validate dimensions for business cards
function validateBCDimensions() {
    const length = parseFloat(document.getElementById('bc-length').value);
    const width = parseFloat(document.getElementById('bc-width').value);
    
    if (length > 0 && width > 0) {
        bcOrderData.length = length;
        bcOrderData.width = width;
        if (exceedsPaperSizeLimit(length, width, bcOrderData.unit)) {
            maybeShowSizeLimitPopup(bcOrderData);
            bcOrderData.length = null;
            bcOrderData.width = null;
            document.getElementById('bc-length').value = '';
            document.getElementById('bc-width').value = '';
        } else {
            bcOrderData.sizeLimitAlertShown = false;
        }
    } else {
        bcOrderData.length = null;
        bcOrderData.width = null;
        bcOrderData.sizeLimitAlertShown = false;
    }
    
    updateBCCalculateButton();
}

// Validate quantity for stickers
function validateQuantity() {
    const quantityInput = document.getElementById('quantity');
    if (!quantityInput) return;
    
    const quantity = parseInt(quantityInput.value);
    const errorEl = document.getElementById('quantity-error');
    
    if (!quantity || quantity < 100) {
        if (errorEl) {
            errorEl.textContent = 'Quantity must be at least 100';
        }
        quantityInput.classList.add('error');
        orderData.quantity = null;
    } else {
        if (errorEl) {
            errorEl.textContent = '';
        }
        quantityInput.classList.remove('error');
        orderData.quantity = quantity;
    }
    
    updateStickerCalculateButton();
}

// Validate quantity for business cards
function validateBCQuantity() {
    const quantityInput = document.getElementById('bc-quantity');
    if (!quantityInput) return;
    
    const quantity = parseInt(quantityInput.value);
    let errorEl = document.getElementById('bc-quantity-error');
    
    if (!errorEl && quantityInput) {
        const formGroup = quantityInput.closest('.form-group');
        if (formGroup) {
            errorEl = document.createElement('span');
            errorEl.className = 'error-message';
            errorEl.id = 'bc-quantity-error';
            formGroup.appendChild(errorEl);
        }
    }
    
    if (!quantity || quantity < 100) {
        if (errorEl) {
            errorEl.textContent = 'Quantity must be at least 100';
        }
        quantityInput.classList.add('error');
        bcOrderData.quantity = null;
    } else {
        if (errorEl) {
            errorEl.textContent = '';
        }
        quantityInput.classList.remove('error');
        bcOrderData.quantity = quantity;
    }
    
    updateBCCalculateButton();
}

// Select design option for stickers
function selectDesignOption(hasDesign) {
    orderData.hasDesign = hasDesign;
    document.getElementById('btn-has-design').classList.toggle('active', hasDesign);
    document.getElementById('btn-no-design').classList.toggle('active', !hasDesign);
    updateStickerCalculateButton();
}

// Select design option for business cards
function selectBCDesignOption(hasDesign) {
    bcOrderData.hasDesign = hasDesign;
    document.getElementById('bc-btn-has-design').classList.toggle('active', hasDesign);
    document.getElementById('bc-btn-no-design').classList.toggle('active', !hasDesign);
    
    updateBCCalculateButton();
}

// Select print side for business cards
function selectBCPrintSide(side) {
    bcOrderData.printSide = side;
    document.getElementById('bc-btn-single-side').classList.toggle('active', side === 'single');
    document.getElementById('bc-btn-front-back').classList.toggle('active', side === 'front-back');
    
    updateBCCalculateButton();
}

function updateBCRecommendation(paperType) {
    const recommendationBox = document.getElementById('bc-paper-recommendation');
    if (!paperType || !bcRecommendations[paperType]) {
        recommendationBox.style.display = 'none';
        return;
    }

    const recommendation = bcRecommendations[paperType];
    document.getElementById('bc-paper-recommendation-title').textContent = recommendation.title;
    const pointsList = document.getElementById('bc-paper-recommendation-points');
    pointsList.innerHTML = '';
    recommendation.points.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        pointsList.appendChild(li);
    });
    document.getElementById('bc-paper-recommendation-footer').textContent = recommendation.footer;
    recommendationBox.style.display = 'block';
}

// Select lamination from dropdown for business cards
function selectBCLaminationFromDropdown() {
    if (document.getElementById('bc-lamination').disabled) return;
    const lamination = document.getElementById('bc-lamination').value;
    if (!lamination || lamination === '') {
        bcOrderData.lamination = null;
        bcOrderData.laminationSelected = false;
        document.getElementById('bc-lamination-details').style.display = 'none';
        document.getElementById('bc-btn-view-lamination-details').style.display = 'none';
        updateBCCalculateButton();
        return;
    }
    
    // Lamination has been selected (even if "None")
    bcOrderData.laminationSelected = true;
    
    if (lamination === 'none') {
        bcOrderData.lamination = null;
        document.getElementById('bc-lamination-details').style.display = 'none';
        document.getElementById('bc-btn-view-lamination-details').style.display = 'none';
    } else {
        bcOrderData.lamination = lamination;
        const laminationInfo = laminationDescriptions[lamination];
        
        // Store lamination details but keep hidden initially
        document.getElementById('bc-lamination-description').textContent = laminationInfo.description;
        document.getElementById('bc-lamination-details').style.display = 'none';
        
        // Show "View Product Details" button (for toggle) - only after selection
        document.getElementById('bc-btn-view-lamination-details').style.display = 'block';
        document.getElementById('bc-view-lamination-details-text').textContent = 'View Product Details';
        document.getElementById('bc-view-lamination-details-icon').textContent = '▼';
    }
    
    updateBCCalculateButton();
}

// Toggle lamination details
function toggleBCLaminationDetails() {
    const laminationDetails = document.getElementById('bc-lamination-details');
    const viewDetailsText = document.getElementById('bc-view-lamination-details-text');
    const viewDetailsIcon = document.getElementById('bc-view-lamination-details-icon');
    
    if (laminationDetails.style.display === 'none' || !laminationDetails.style.display) {
        laminationDetails.style.display = 'block';
        viewDetailsText.textContent = 'Hide Product Details';
        viewDetailsIcon.textContent = '▲';
    } else {
        laminationDetails.style.display = 'none';
        viewDetailsText.textContent = 'View Product Details';
        viewDetailsIcon.textContent = '▼';
    }
}

// Select paper from dropdown for stickers
function selectPaperFromDropdown() {
    const paperType = document.getElementById('paper-format').value;
    if (!paperType) {
        orderData.paperType = null;
        document.getElementById('product-details').style.display = 'none';
        document.getElementById('btn-view-details').style.display = 'none';
        document.getElementById('pricing-info').style.display = 'none';
        updateStickerRecommendation(null);
        applyStickerLaminationRules();
        return;
    }
    
    orderData.paperType = paperType;
    const pricing = paperPricing[paperType];
    
    // Store product details but keep hidden initially
    document.getElementById('product-description').textContent = pricing.description;
    const featuresList = document.getElementById('product-features');
    featuresList.innerHTML = '';
    pricing.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    document.getElementById('product-details').style.display = 'none';
    
    // Show "View Product Details" button
    document.getElementById('btn-view-details').style.display = 'block';
    
    // Show pricing info
    document.getElementById('price-first').textContent = `Rs ${pricing.first}`;
    document.getElementById('price-addon').textContent = `Rs ${pricing.addon}`;
    document.getElementById('pricing-info').style.display = 'block';
    updateStickerRecommendation(paperType);
    applyStickerLaminationRules();
}

// Toggle product details
function toggleProductDetails() {
    const productDetails = document.getElementById('product-details');
    const viewDetailsText = document.getElementById('view-details-text');
    const viewDetailsIcon = document.getElementById('view-details-icon');
    
    if (productDetails.style.display === 'none' || !productDetails.style.display) {
        productDetails.style.display = 'block';
        viewDetailsText.textContent = 'Hide Product Details';
        viewDetailsIcon.textContent = '▲';
    } else {
        productDetails.style.display = 'none';
        viewDetailsText.textContent = 'View Product Details';
        viewDetailsIcon.textContent = '▼';
    }
}

// Select lamination from dropdown for stickers
function selectLaminationFromDropdown() {
    if (document.getElementById('lamination').disabled) return;
    const lamination = document.getElementById('lamination').value;
    if (!lamination || lamination === '') {
        orderData.lamination = null;
        document.getElementById('lamination-details').style.display = 'none';
        document.getElementById('btn-view-lamination-details').style.display = 'none';
        updateStickerCalculateButton();
        return;
    }
    if (lamination === 'none') {
        orderData.lamination = 'none';
        document.getElementById('lamination-details').style.display = 'none';
        document.getElementById('btn-view-lamination-details').style.display = 'none';
        updateStickerCalculateButton();
        return;
    }

    orderData.lamination = lamination;
    const laminationInfo = laminationDescriptions[lamination];
    
    // Store lamination details but keep hidden initially
    document.getElementById('lamination-description').textContent = laminationInfo.description;
    document.getElementById('lamination-details').style.display = 'none';
    
    // Show "View Product Details" button (for toggle) - only after selection
    document.getElementById('btn-view-lamination-details').style.display = 'block';
    document.getElementById('view-lamination-details-text').textContent = 'View Product Details';
    document.getElementById('view-lamination-details-icon').textContent = '▼';
    
    updateStickerCalculateButton();
}

// Toggle lamination details for stickers
function toggleLaminationDetails() {
    const laminationDetails = document.getElementById('lamination-details');
    const viewDetailsText = document.getElementById('view-lamination-details-text');
    const viewDetailsIcon = document.getElementById('view-lamination-details-icon');
    
    if (laminationDetails.style.display === 'none' || !laminationDetails.style.display) {
        laminationDetails.style.display = 'block';
        viewDetailsText.textContent = 'Hide Product Details';
        viewDetailsIcon.textContent = '▲';
    } else {
        laminationDetails.style.display = 'none';
        viewDetailsText.textContent = 'View Product Details';
        viewDetailsIcon.textContent = '▼';
    }
}

// Select paper from dropdown for business cards
function selectBCPaperFromDropdown() {
    const paperType = document.getElementById('bc-paper-format').value;
    if (!paperType) {
        bcOrderData.paperType = null;
        document.getElementById('bc-product-details').style.display = 'none';
        document.getElementById('bc-btn-view-details').style.display = 'none';
        document.getElementById('bc-pricing-info').style.display = 'none';
        document.getElementById('bc-lamination-details').style.display = 'none';
        document.getElementById('bc-btn-view-lamination-details').style.display = 'none';
        updateBCRecommendation(null);
        applyBCLaminationRules();
        return;
    }
    
    bcOrderData.paperType = paperType;
    const pricing = bcPaperPricing[paperType];
    
    // Store product details but keep hidden initially
    document.getElementById('bc-product-description').textContent = pricing.description;
    const featuresList = document.getElementById('bc-product-features');
    featuresList.innerHTML = '';
    pricing.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Keep product details hidden by default
    document.getElementById('bc-product-details').style.display = 'none';
    
    // Show "View Product Details" button (for toggle)
    document.getElementById('bc-btn-view-details').style.display = 'block';
    document.getElementById('bc-view-details-text').textContent = 'View Product Details';
    document.getElementById('bc-view-details-icon').textContent = '▼';
    
    // Show pricing info
    document.getElementById('bc-price-first').textContent = `Rs ${pricing.first}`;
    document.getElementById('bc-price-addon').textContent = `Rs ${pricing.addon}`;
    document.getElementById('bc-pricing-info').style.display = 'block';
    updateBCRecommendation(paperType);
    applyBCLaminationRules();
}

// Toggle product details for business cards
function toggleBCProductDetails() {
    const productDetails = document.getElementById('bc-product-details');
    const viewDetailsText = document.getElementById('bc-view-details-text');
    const viewDetailsIcon = document.getElementById('bc-view-details-icon');
    
    if (productDetails.style.display === 'none' || !productDetails.style.display) {
        productDetails.style.display = 'block';
        viewDetailsText.textContent = 'Hide Product Details';
        viewDetailsIcon.textContent = '▲';
    } else {
        productDetails.style.display = 'none';
        viewDetailsText.textContent = 'View Product Details';
        viewDetailsIcon.textContent = '▼';
    }
}

// Calculate price for stickers
function calculatePrice() {
    // Validate quantity
    const quantity = parseInt(document.getElementById('quantity').value);
    if (!quantity || quantity < 100) {
        const errorEl = document.getElementById('quantity-error');
        const inputEl = document.getElementById('quantity');
        if (errorEl) {
            errorEl.textContent = 'Quantity must be at least 100';
        }
        if (inputEl) {
            inputEl.classList.add('error');
        }
        return;
    }
    
    if (!orderData.length || !orderData.width || !orderData.quantity || !orderData.paperType || !orderData.lamination || orderData.hasDesign === null) {
        if (orderData.hasDesign === null) {
            updateStickerDesignFileError();
        }
        if (!orderData.lamination) {
            alert('Please select a Lamination option');
        }
        return;
    }
    
    // Convert dimensions to mm for calculations
    let lengthMm = orderData.length;
    let widthMm = orderData.width;
    
    lengthMm = convertToMm(lengthMm, orderData.unit);
    widthMm = convertToMm(widthMm, orderData.unit);
    
    // Convert paper size to mm
    const paperWidthMm = inchToMm(PAPER_WIDTH_INCH);
    const paperHeightMm = inchToMm(PAPER_HEIGHT_INCH);
    
    // Calculate stickers per sheet (with 2mm spacing)
    const stickerLengthWithSpacing = lengthMm + SPACING_MM;
    const stickerWidthWithSpacing = widthMm + SPACING_MM;
    
    const stickersPerRow = Math.floor(paperWidthMm / stickerLengthWithSpacing);
    const rows = Math.floor(paperHeightMm / stickerWidthWithSpacing);
    
    const stickersPerSheet = stickersPerRow * rows;
    
    // Calculate sheets required + wastage sheets
    const actualSheetsRequired = Math.ceil(orderData.quantity / stickersPerSheet);
    const wastageSheets = getWastageSheets(actualSheetsRequired);
    const sheetsRequired = actualSheetsRequired + wastageSheets;
    
    // Calculate base cost
    const pricing = paperPricing[orderData.paperType];
    let totalCost = pricing.first;
    if (sheetsRequired > 1) {
        totalCost += (sheetsRequired - 1) * pricing.addon;
    }
    
    // Calculate Lamination cost (if selected)
    let laminationCost = 0;
    if (orderData.lamination && orderData.lamination !== 'none') {
        if (sheetsRequired <= 50) {
            laminationCost = 150;
        } else {
            laminationCost = sheetsRequired * 3;
        }
        totalCost += laminationCost;
    }
    orderData.laminationCost = laminationCost;
    
    // Apply bulk discount if total cost >= 3000
    let discountAmount = 0;
    let finalTotal = totalCost;
    if (totalCost >= 3000) {
        discountAmount = Math.round(totalCost * 0.17);
        finalTotal = totalCost - discountAmount;
    }
    orderData.discountAmount = discountAmount;
    orderData.finalTotal = finalTotal;
    
    // Store results
    orderData.stickersPerSheet = stickersPerSheet;
    orderData.stickersPerRow = stickersPerRow;
    orderData.rows = rows;
    orderData.sheetsRequired = sheetsRequired;
    orderData.wastageSheets = wastageSheets;
    orderData.totalCost = totalCost;
    
    // Display results
    document.getElementById('result-stickers-per-sheet').textContent = stickersPerSheet;
    document.getElementById('result-sheets').textContent = `${sheetsRequired} (${actualSheetsRequired} + ${wastageSheets} wastage)`;
    
    // Update cost breakdown display
    const costSection = document.getElementById('cost-breakdown-section');
    
    // Base cost
    document.getElementById('cost-sheets').textContent = `${sheetsRequired} (${actualSheetsRequired} + ${wastageSheets})`;
    
    // Remove existing Lamination row if it exists
    const existingLaminationRow = document.querySelector('.lamination-row');
    if (existingLaminationRow) existingLaminationRow.remove();
    
    // Add Lamination cost if applicable
    const grandTotalRow = costSection.querySelector('.grand-total');
    if (laminationCost > 0) {
        const laminationType = orderData.lamination === 'matte' ? 'Matte' : 'Glossy';
        const laminationHtml = `<div class="info-row lamination-row">
            <span>${laminationType} Lamination:</span>
            <span>Rs ${laminationCost}</span>
        </div>`;
        grandTotalRow.insertAdjacentHTML('beforebegin', laminationHtml);
    }
    
    // Calculate subtotal (base cost + lamination)
    const subtotal = pricing.first + (sheetsRequired > 1 ? (sheetsRequired - 1) * pricing.addon : 0) + laminationCost;
    document.getElementById('cost-total').textContent = `Rs ${subtotal}`;
    
    if (discountAmount > 0) {
        document.getElementById('cost-grand-total').textContent = `Rs ${finalTotal}`;
        // Add discount display if not exists
        let discountRow = document.querySelector('.discount-row');
        if (!discountRow) {
            const discountHtml = `<div class="info-row discount-row" style="color: var(--success-color);">
                <span>Bulk Discount (17%):</span>
                <span>-Rs ${discountAmount}</span>
            </div>`;
            grandTotalRow.insertAdjacentHTML('beforebegin', discountHtml);
        }
    } else {
        document.getElementById('cost-grand-total').textContent = `Rs ${subtotal}`;
        // Remove discount row if exists
        const discountRow = document.querySelector('.discount-row');
        if (discountRow) discountRow.remove();
    }
    
    // Show sections
    document.getElementById('layout-info-section').style.display = 'block';
    document.getElementById('cost-breakdown-section').style.display = 'block';
    document.getElementById('action-buttons').style.display = 'grid';
    document.getElementById('expert-help-section').style.display = 'block';
    
    // Scroll to cost breakdown section
    setTimeout(() => {
        const costSection = document.getElementById('cost-breakdown-section');
        if (costSection) {
            costSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);

}

// Calculate price for business cards
function calculateBCPrice() {
    // Validate quantity
    const quantity = parseInt(document.getElementById('bc-quantity').value);
    if (!quantity || quantity < 100) {
        let errorEl = document.getElementById('bc-quantity-error');
        const inputEl = document.getElementById('bc-quantity');
        
        if (!errorEl && inputEl) {
            const formGroup = inputEl.closest('.form-group');
            if (formGroup) {
                errorEl = document.createElement('span');
                errorEl.className = 'error-message';
                errorEl.id = 'bc-quantity-error';
                formGroup.appendChild(errorEl);
            }
        }
        
        if (errorEl) {
            errorEl.textContent = 'Quantity must be at least 100';
        }
        if (inputEl) {
            inputEl.classList.add('error');
        }
        return;
    }
    
    // Validate Design File selection
    if (bcOrderData.hasDesign === null) {
        alert('Please select a Design File option');
        return;
    }
    
    // Validate Print Side selection (should always have a value, but check anyway)
    if (!bcOrderData.printSide) {
        alert('Please select a Print Side option');
        return;
    }
    
    if (!bcOrderData.length || !bcOrderData.width || !bcOrderData.quantity || !bcOrderData.paperType) {
        return;
    }
    
    // Convert dimensions to mm for calculations
    let lengthMm = bcOrderData.length;
    let widthMm = bcOrderData.width;
    
    lengthMm = convertToMm(lengthMm, bcOrderData.unit);
    widthMm = convertToMm(widthMm, bcOrderData.unit);
    
    // Convert paper size to mm
    const paperWidthMm = inchToMm(PAPER_WIDTH_INCH);
    const paperHeightMm = inchToMm(PAPER_HEIGHT_INCH);
    
    // Calculate cards per sheet (with 2mm spacing)
    const cardLengthWithSpacing = lengthMm + SPACING_MM;
    const cardWidthWithSpacing = widthMm + SPACING_MM;
    
    const cardsPerRow = Math.floor(paperWidthMm / cardLengthWithSpacing);
    const rows = Math.floor(paperHeightMm / cardWidthWithSpacing);
    
    const cardsPerSheet = cardsPerRow * rows;
    
    // Calculate sheets required + wastage sheets
    const actualSheetsRequired = Math.ceil(bcOrderData.quantity / cardsPerSheet);
    const wastageSheets = getWastageSheets(actualSheetsRequired);
    const sheetsRequired = actualSheetsRequired + wastageSheets;
    
    // Calculate base cost
    const pricing = bcPaperPricing[bcOrderData.paperType];
    let totalCost = pricing.first;
    if (sheetsRequired > 1) {
        totalCost += (sheetsRequired - 1) * pricing.addon;
    }
    
    // Calculate Front & Back cost (if selected)
    let frontBackCost = 0;
    if (bcOrderData.printSide === 'front-back' && frontBackPricing[bcOrderData.paperType]) {
        frontBackCost = sheetsRequired * frontBackPricing[bcOrderData.paperType];
        totalCost += frontBackCost;
    }
    bcOrderData.frontBackCost = frontBackCost;
    
    // Calculate Lamination cost (if selected)
    let laminationCost = 0;
    if (bcOrderData.lamination) {
        if (sheetsRequired <= 50) {
            laminationCost = 150;
        } else {
            laminationCost = sheetsRequired * 3;
        }
        totalCost += laminationCost;
    }
    bcOrderData.laminationCost = laminationCost;
    
    // Apply bulk discount if total cost >= 3000
    let discountAmount = 0;
    let finalTotal = totalCost;
    if (totalCost >= 3000) {
        discountAmount = Math.round(totalCost * 0.17);
        finalTotal = totalCost - discountAmount;
    }
    bcOrderData.discountAmount = discountAmount;
    bcOrderData.finalTotal = finalTotal;
    
    // Store results
    bcOrderData.cardsPerSheet = cardsPerSheet;
    bcOrderData.cardsPerRow = cardsPerRow;
    bcOrderData.rows = rows;
    bcOrderData.sheetsRequired = sheetsRequired;
    bcOrderData.wastageSheets = wastageSheets;
    bcOrderData.totalCost = totalCost;
    
    // Display results
    document.getElementById('bc-result-cards-per-sheet').textContent = cardsPerSheet;
    document.getElementById('bc-result-sheets').textContent = `${sheetsRequired} (${actualSheetsRequired} + ${wastageSheets} wastage)`;
    
    // Update cost breakdown display
    const costSection = document.getElementById('bc-cost-breakdown-section');
    
    // Base cost
    document.getElementById('bc-cost-sheets').textContent = `${sheetsRequired} (${actualSheetsRequired} + ${wastageSheets})`;
    document.getElementById('bc-cost-price-per-sheet').textContent = 
        sheetsRequired === 1 ? `Rs ${pricing.first}` : `Rs ${pricing.first} (first) + Rs ${pricing.addon} × ${sheetsRequired - 1}`;
    
    // Remove existing Front & Back and Lamination rows if they exist
    const existingFrontBackRow = document.querySelector('.bc-front-back-row');
    const existingLaminationRow = document.querySelector('.bc-lamination-row');
    if (existingFrontBackRow) existingFrontBackRow.remove();
    if (existingLaminationRow) existingLaminationRow.remove();
    
    // Add Front & Back cost if applicable
    const grandTotalRow = costSection.querySelector('.grand-total');
    if (frontBackCost > 0) {
        const frontBackHtml = `<div class="info-row bc-front-back-row">
            <span>Front & Back (${sheetsRequired} sheets × Rs ${frontBackPricing[bcOrderData.paperType]}):</span>
            <span>Rs ${frontBackCost}</span>
        </div>`;
        grandTotalRow.insertAdjacentHTML('beforebegin', frontBackHtml);
    }
    
    // Add Lamination cost if applicable
    if (laminationCost > 0) {
        const laminationType = bcOrderData.lamination === 'matte' ? 'Matte' : 'Glossy';
        const laminationHtml = `<div class="info-row bc-lamination-row">
            <span>${laminationType} Lamination:</span>
            <span>Rs ${laminationCost}</span>
        </div>`;
        grandTotalRow.insertAdjacentHTML('beforebegin', laminationHtml);
    }
    
    // Calculate subtotal (base cost + front/back + lamination)
    const subtotal = pricing.first + (sheetsRequired > 1 ? (sheetsRequired - 1) * pricing.addon : 0) + frontBackCost + laminationCost;
    document.getElementById('bc-cost-total').textContent = `Rs ${subtotal}`;
    
    if (discountAmount > 0) {
        document.getElementById('bc-cost-grand-total').textContent = `Rs ${finalTotal}`;
        // Add discount display if not exists
        let discountRow = document.querySelector('.bc-discount-row');
        if (!discountRow) {
            const discountHtml = `<div class="info-row bc-discount-row" style="color: var(--success-color);">
                <span>Bulk Discount (17%):</span>
                <span>-Rs ${discountAmount}</span>
            </div>`;
            grandTotalRow.insertAdjacentHTML('beforebegin', discountHtml);
        }
    } else {
        document.getElementById('bc-cost-grand-total').textContent = `Rs ${subtotal}`;
        // Remove discount row if exists
        const discountRow = document.querySelector('.bc-discount-row');
        if (discountRow) discountRow.remove();
    }
    
    // Show sections
    document.getElementById('bc-layout-info-section').style.display = 'block';
    document.getElementById('bc-cost-breakdown-section').style.display = 'block';
    document.getElementById('bc-action-buttons').style.display = 'grid';
    document.getElementById('bc-expert-help-section').style.display = 'block';
    
    // Scroll to cost breakdown section
    setTimeout(() => {
        const costSection = document.getElementById('bc-cost-breakdown-section');
        if (costSection) {
            costSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);

}

// Reset calculation for stickers
function resetCalculation() {
    document.getElementById('layout-info-section').style.display = 'none';
    document.getElementById('cost-breakdown-section').style.display = 'none';
    document.getElementById('action-buttons').style.display = 'none';
    document.getElementById('btn-calculate').style.display = 'none';
    document.getElementById('expert-help-section').style.display = 'none';
}

// Reset calculation for business cards
function resetBCCalculation() {
    document.getElementById('bc-layout-info-section').style.display = 'none';
    document.getElementById('bc-cost-breakdown-section').style.display = 'none';
    document.getElementById('bc-action-buttons').style.display = 'none';
    document.getElementById('bc-btn-calculate').style.display = 'none';
    document.getElementById('bc-expert-help-section').style.display = 'none';
}

// Proceed to order form for stickers
function proceedToOrder() {
    document.getElementById('stickers-page').classList.remove('active');
    document.getElementById('order-page').classList.add('active');
    window.currentOrderType = 'stickers';
    displayOrderSummary();
    loadSavedCustomerData();
}

// Proceed to order form for business cards
function proceedToBCOrder() {
    document.getElementById('business-card-page').classList.remove('active');
    document.getElementById('order-page').classList.add('active');
    window.currentOrderType = 'business-card';
    displayOrderSummary();
    loadSavedCustomerData();
}

// Display order summary
function displayOrderSummary() {
    const summaryContent = document.getElementById('order-summary-content');
    let orderDataToUse = {};
    let pricing = {};
    
    if (window.currentOrderType === 'stickers') {
        orderDataToUse = orderData;
        pricing = paperPricing[orderData.paperType];
    } else if (window.currentOrderType === 'business-card') {
        orderDataToUse = bcOrderData;
        pricing = bcPaperPricing[bcOrderData.paperType];
    }
    
    const finalTotal = orderDataToUse.finalTotal || orderDataToUse.totalCost;
    const discountAmount = orderDataToUse.discountAmount || 0;
    
    let html = '';
    if (window.currentOrderType === 'stickers') {
        html = `
            <div class="order-summary-item">
                <span>Type:</span>
                <span>Stickers</span>
            </div>
            <div class="order-summary-item">
                <span>Size:</span>
                <span>${orderDataToUse.length} ${getUnitDisplayName(orderDataToUse.unit)} × ${orderDataToUse.width} ${getUnitDisplayName(orderDataToUse.unit)}</span>
            </div>
            <div class="order-summary-item">
                <span>Quantity:</span>
                <span>${orderDataToUse.quantity}</span>
            </div>
            <div class="order-summary-item">
                <span>Paper Type:</span>
                <span>${pricing.name}</span>
            </div>
            <div class="order-summary-item">
                <span>Lamination:</span>
                <span>${orderDataToUse.lamination === 'none' ? 'None' : (orderDataToUse.lamination ? (orderDataToUse.lamination === 'matte' ? 'Matte' : 'Glossy') : 'None')}</span>
            </div>
            <div class="order-summary-item">
                <span>Sheets:</span>
                <span>${orderDataToUse.sheetsRequired}</span>
            </div>
            <div class="order-summary-item">
                <span>Wastage Sheets:</span>
                <span>${orderDataToUse.wastageSheets || 0}</span>
            </div>
        `;
    } else {
        html = `
            <div class="order-summary-item">
                <span>Type:</span>
                <span>Artboard/Artpaper</span>
            </div>
            <div class="order-summary-item">
                <span>Size:</span>
                <span>${orderDataToUse.length} ${getUnitDisplayName(orderDataToUse.unit)} × ${orderDataToUse.width} ${getUnitDisplayName(orderDataToUse.unit)}</span>
            </div>
            <div class="order-summary-item">
                <span>Quantity:</span>
                <span>${orderDataToUse.quantity}</span>
            </div>
            <div class="order-summary-item">
                <span>Paper Type:</span>
                <span>${pricing.name}</span>
            </div>
            <div class="order-summary-item">
                <span>Print Side:</span>
                <span>${orderDataToUse.printSide === 'front-back' ? 'Front & Back' : 'Single Side'}</span>
            </div>
            <div class="order-summary-item">
                <span>Lamination:</span>
                <span>${orderDataToUse.lamination ? (orderDataToUse.lamination === 'matte' ? 'Matte' : 'Glossy') : 'None'}</span>
            </div>
            <div class="order-summary-item">
                <span>Sheets:</span>
                <span>${orderDataToUse.sheetsRequired}</span>
            </div>
            <div class="order-summary-item">
                <span>Wastage Sheets:</span>
                <span>${orderDataToUse.wastageSheets || 0}</span>
            </div>
        `;
    }
    
    // Calculate subtotal (base + front/back + lamination)
    let subtotal = orderDataToUse.totalCost;
    if (window.currentOrderType === 'stickers') {
        const baseCost = pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0);
        const laminationCost = orderDataToUse.laminationCost || 0;
        subtotal = baseCost + laminationCost;
        
        if (laminationCost > 0) {
            html += `
                <div class="order-summary-item">
                    <span>Lamination:</span>
                    <span>Rs ${laminationCost}</span>
                </div>
            `;
        }
    } else if (window.currentOrderType === 'business-card') {
        const baseCost = pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0);
        const frontBackCost = orderDataToUse.frontBackCost || 0;
        const laminationCost = orderDataToUse.laminationCost || 0;
        subtotal = baseCost + frontBackCost + laminationCost;
        
        if (frontBackCost > 0) {
            html += `
                <div class="order-summary-item">
                    <span>Front & Back:</span>
                    <span>Rs ${frontBackCost}</span>
                </div>
            `;
        }
        if (laminationCost > 0) {
            html += `
                <div class="order-summary-item">
                    <span>Lamination:</span>
                    <span>Rs ${laminationCost}</span>
                </div>
            `;
        }
    }
    
    html += `
        <div class="order-summary-item">
            <span>Subtotal:</span>
            <span>Rs ${subtotal}</span>
        </div>
    `;
    
    if (discountAmount > 0) {
        html += `
            <div class="order-summary-item">
                <span>Discount (17%):</span>
                <span style="color: var(--success-color);">-Rs ${discountAmount}</span>
            </div>
        `;
    }
    
    html += `
        <div class="order-summary-item order-summary-total">
            <span>Total:</span>
            <strong>Rs ${finalTotal}</strong>
        </div>
    `;
    
    summaryContent.innerHTML = html;
}

// Load saved customer data
function loadSavedCustomerData() {
    const savedName = localStorage.getItem('shaikgraphix_customer_name');
    const savedPhone = localStorage.getItem('shaikgraphix_customer_phone');
    
    if (savedName) {
        document.getElementById('customer-name').value = savedName;
    }
    if (savedPhone) {
        document.getElementById('customer-phone').value = savedPhone;
    }
}

// Save customer data
function saveCustomerData(name, phone) {
    localStorage.setItem('shaikgraphix_customer_name', name);
    localStorage.setItem('shaikgraphix_customer_phone', phone);
}

// Validation functions
function validateName() {
    const name = document.getElementById('customer-name').value.trim();
    const errorEl = document.getElementById('name-error');
    const inputEl = document.getElementById('customer-name');
    
    if (!name) {
        errorEl.textContent = 'Name is required';
        inputEl.classList.add('error');
        return false;
    } else {
        errorEl.textContent = '';
        inputEl.classList.remove('error');
        return true;
    }
}

function validatePhone() {
    const phone = document.getElementById('customer-phone').value.trim();
    const errorEl = document.getElementById('phone-error');
    const inputEl = document.getElementById('customer-phone');
    
    if (!phone) {
        errorEl.textContent = 'Phone number is required';
        inputEl.classList.add('error');
        return false;
    } else if (phone.length !== 10 || !/^\d+$/.test(phone)) {
        errorEl.textContent = 'Phone number must be 10 digits';
        inputEl.classList.add('error');
        return false;
    } else {
        errorEl.textContent = '';
        inputEl.classList.remove('error');
        return true;
    }
}


// Go back to results
function goBackToResults() {
    document.getElementById('order-page').classList.remove('active');
    if (window.currentOrderType === 'stickers') {
        document.getElementById('stickers-page').classList.add('active');
    } else if (window.currentOrderType === 'business-card') {
        document.getElementById('business-card-page').classList.add('active');
    }
}

// Submit order
function submitOrder(event) {
    event.preventDefault();
    
    // Validate form
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const deliveryAddress = document.getElementById('delivery-address').value.trim();
    const addressError = document.getElementById('address-error');
    const addressInput = document.getElementById('delivery-address');
    
    let isAddressValid = true;
    if (!deliveryAddress) {
        addressError.textContent = 'Delivery address is required';
        addressInput.classList.add('error');
        isAddressValid = false;
    } else {
        addressError.textContent = '';
        addressInput.classList.remove('error');
    }
    
    if (!isNameValid || !isPhoneValid || !isAddressValid) {
        return;
    }
    
    const customerName = document.getElementById('customer-name').value.trim();
    const customerPhone = document.getElementById('customer-phone').value.trim();
    const gstName = document.getElementById('gst-name').value.trim();
    const additionalNotes = document.getElementById('additional-notes').value.trim();
    
    // Save customer data
    saveCustomerData(customerName, customerPhone);
    
    let orderSummary = '';
    let orderDataToUse = {};
    let pricing = {};
    
    if (window.currentOrderType === 'stickers') {
        orderDataToUse = orderData;
        pricing = paperPricing[orderData.paperType];
        const laminationText = orderData.lamination === 'none' ? 'None' : (orderData.lamination ? (orderData.lamination === 'matte' ? 'Matte Lamination' : 'Glossy Lamination') : 'None');
        orderSummary = `🎨 *ShaikGraphix Order - Stickers*

*Order Details:*
• Sticker Size: ${orderData.length} ${getUnitDisplayName(orderData.unit)} × ${orderData.width} ${getUnitDisplayName(orderData.unit)}
• Quantity: ${orderData.quantity} stickers
• Paper Type: ${pricing.name}
• Lamination: ${laminationText}
• Sheets Required: ${orderData.sheetsRequired}
• Wastage Sheets: ${orderData.wastageSheets || 0}
• Stickers per Sheet: ${orderData.stickersPerSheet}
• Layout: ${orderData.stickersPerRow} per row × ${orderData.rows} rows`;
    } else if (window.currentOrderType === 'business-card') {
        orderDataToUse = bcOrderData;
        pricing = bcPaperPricing[bcOrderData.paperType];
        const printSideText = bcOrderData.printSide === 'front-back' ? 'Front & Back' : 'Single Side';
        const laminationText = bcOrderData.lamination ? (bcOrderData.lamination === 'matte' ? 'Matte Lamination' : 'Glossy Lamination') : 'None';
        orderSummary = `📄 *ShaikGraphix Order - Artboard/Artpaper Printing*

*Order Details:*
• Size: ${bcOrderData.length} ${getUnitDisplayName(bcOrderData.unit)} × ${bcOrderData.width} ${getUnitDisplayName(bcOrderData.unit)}
• Quantity: ${bcOrderData.quantity} pieces
• Paper Type: ${pricing.name}
• Print Side: ${printSideText}
• Lamination: ${laminationText}
• Sheets Required: ${bcOrderData.sheetsRequired}
• Wastage Sheets: ${bcOrderData.wastageSheets || 0}
• Cards per Sheet: ${bcOrderData.cardsPerSheet}
• Layout: ${bcOrderData.cardsPerRow} per row × ${bcOrderData.rows} rows`;
    }
    
    const finalTotal = orderDataToUse.finalTotal || orderDataToUse.totalCost;
    const discountAmount = orderDataToUse.discountAmount || 0;
    
    // Calculate subtotal
    let subtotal = orderDataToUse.totalCost;
    if (window.currentOrderType === 'stickers') {
        const baseCost = pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0);
        const laminationCost = orderDataToUse.laminationCost || 0;
        subtotal = baseCost + laminationCost;
    } else if (window.currentOrderType === 'business-card') {
        const baseCost = pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0);
        const frontBackCost = orderDataToUse.frontBackCost || 0;
        const laminationCost = orderDataToUse.laminationCost || 0;
        subtotal = baseCost + frontBackCost + laminationCost;
    }
    
    orderSummary += `

*Pricing:*
• Base Cost: Rs ${pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0)}`;
    
    if (window.currentOrderType === 'stickers') {
        if (orderDataToUse.laminationCost > 0) {
            orderSummary += `
• Lamination: Rs ${orderDataToUse.laminationCost}`;
        }
    } else if (window.currentOrderType === 'business-card') {
        if (orderDataToUse.frontBackCost > 0) {
            orderSummary += `
• Front & Back: Rs ${orderDataToUse.frontBackCost}`;
        }
        if (orderDataToUse.laminationCost > 0) {
            orderSummary += `
• Lamination: Rs ${orderDataToUse.laminationCost}`;
        }
    }
    
    orderSummary += `
• Subtotal: Rs ${subtotal}`;
    
    if (discountAmount > 0) {
        orderSummary += `
• Bulk Discount (17%): -Rs ${discountAmount}`;
    }
    
    orderSummary += `
• Total Cost: Rs ${finalTotal}

*Customer Information:*
• Name: ${customerName}
• Phone: ${customerPhone}
• Address: ${deliveryAddress}
${gstName ? `• GST/Business Name: ${gstName}` : ''}
${additionalNotes ? `• Notes: ${additionalNotes}` : ''}

*Payment:*
• Method: GPay
• Number: 9790282434
• Name: SHAFEEKA

Please confirm this order.`;
    
    // Encode for WhatsApp
    const whatsappNumber = '919042251453';
    const encodedMessage = encodeURIComponent(orderSummary);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show success message
    const successMessage = document.getElementById('success-message');
    if (successMessage) {
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Download Order Summary as PDF
function downloadOrderPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    let orderDataToUse = {};
    let pricing = {};
    
    if (window.currentOrderType === 'stickers') {
        orderDataToUse = orderData;
        pricing = paperPricing[orderData.paperType];
    } else if (window.currentOrderType === 'business-card') {
        orderDataToUse = bcOrderData;
        pricing = bcPaperPricing[bcOrderData.paperType];
    }
    
    const finalTotal = orderDataToUse.finalTotal || orderDataToUse.totalCost;
    const discountAmount = orderDataToUse.discountAmount || 0;
    
    // Set up colors - dark brown (#64494f = rgb(100, 73, 79))
    const darkBrown = [100, 73, 79];
    const lightGrey = [240, 240, 240];
    
    // Draw white card background with rounded corners effect
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(15, 15, 180, 100, 3, 3, 'F');
    
    // Title - Order Summary in dark brown, bold
    doc.setFontSize(18);
    doc.setTextColor(...darkBrown);
    doc.setFont(undefined, 'bold');
    doc.text('Order Summary', 105, 30, { align: 'center' });
    
    // Draw line under title
    doc.setDrawColor(...darkBrown);
    doc.setLineWidth(0.5);
    doc.line(25, 35, 185, 35);
    
    // Start position for content
    let yPos = 45;
    const lineHeight = 7;
    const leftMargin = 25;
    
    // Set normal font
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    
    // Type
    doc.text('Type:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    const typeText = window.currentOrderType === 'stickers' ? 'Stickers' : 'Artboard/Artpaper Printing';
    doc.text(typeText, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    
    // Draw separator line
    doc.setDrawColor(lightGrey[0], lightGrey[1], lightGrey[2]);
    doc.setLineWidth(0.3);
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Size
    doc.text('Size:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(`${orderDataToUse.length} ${getUnitDisplayName(orderDataToUse.unit)} × ${orderDataToUse.width} ${getUnitDisplayName(orderDataToUse.unit)}`, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Quantity
    doc.text('Quantity:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(`${orderDataToUse.quantity}`, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Paper Type
    doc.text('Paper Type:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(pricing.name, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Print Side (for business cards only)
    if (window.currentOrderType === 'business-card') {
        doc.text('Print Side:', leftMargin, yPos);
        doc.setFont(undefined, 'bold');
        const printSideText = orderDataToUse.printSide === 'front-back' ? 'Front & Back' : 'Single Side';
        doc.text(printSideText, leftMargin + 30, yPos);
        doc.setFont(undefined, 'normal');
        yPos += lineHeight;
        doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    }
    
    // Lamination (for business cards only)
    if (window.currentOrderType === 'business-card') {
        doc.text('Lamination:', leftMargin, yPos);
        doc.setFont(undefined, 'bold');
        const laminationText = orderDataToUse.lamination === 'none' ? 'None' : (orderDataToUse.lamination === 'matte' ? 'Matte' : 'Glossy');
        doc.text(laminationText, leftMargin + 30, yPos);
        doc.setFont(undefined, 'normal');
        yPos += lineHeight;
        doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    }
    
    // Sheets
    doc.text('Sheets:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(`${orderDataToUse.sheetsRequired}`, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Base Cost
    const baseCost = pricing.first + (orderDataToUse.sheetsRequired > 1 ? (orderDataToUse.sheetsRequired - 1) * pricing.addon : 0);
    doc.text('Base Cost:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(`Rs ${baseCost}`, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    
    // Front & Back cost (for business cards only)
    if (window.currentOrderType === 'business-card' && orderDataToUse.frontBackCost > 0) {
        doc.text('Front & Back:', leftMargin, yPos);
        doc.setFont(undefined, 'bold');
        doc.text(`Rs ${orderDataToUse.frontBackCost}`, leftMargin + 30, yPos);
        doc.setFont(undefined, 'normal');
        yPos += lineHeight;
        doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    }
    
    // Lamination cost (for business cards only)
    if (window.currentOrderType === 'business-card' && orderDataToUse.laminationCost > 0) {
        doc.text('Lamination:', leftMargin, yPos);
        doc.setFont(undefined, 'bold');
        doc.text(`Rs ${orderDataToUse.laminationCost}`, leftMargin + 30, yPos);
        doc.setFont(undefined, 'normal');
        yPos += lineHeight;
        doc.line(leftMargin, yPos - 2, 185, yPos - 2);
    }
    
    // Subtotal
    let subtotal = orderDataToUse.totalCost;
    if (window.currentOrderType === 'business-card') {
        subtotal = baseCost + (orderDataToUse.frontBackCost || 0) + (orderDataToUse.laminationCost || 0);
    }
    doc.text('Subtotal:', leftMargin, yPos);
    doc.setFont(undefined, 'bold');
    doc.text(`Rs ${subtotal}`, leftMargin + 30, yPos);
    doc.setFont(undefined, 'normal');
    yPos += lineHeight;
    
    // Discount if applicable
    if (discountAmount > 0) {
        doc.line(leftMargin, yPos - 2, 185, yPos - 2);
        doc.text('Discount (17%):', leftMargin, yPos);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(16, 185, 129); // Green for discount
        doc.text(`-Rs ${discountAmount}`, leftMargin + 30, yPos);
        doc.setTextColor(0, 0, 0);
        doc.setFont(undefined, 'normal');
        yPos += lineHeight;
    }
    
    // Draw dark brown line before total
    doc.setDrawColor(...darkBrown);
    doc.setLineWidth(0.5);
    doc.line(leftMargin, yPos + 2, 185, yPos + 2);
    yPos += lineHeight + 3;
    
    // Total - bold, dark brown, right aligned
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(...darkBrown);
    doc.text('Total:', leftMargin, yPos);
    doc.text(`Rs ${finalTotal}`, 185, yPos, { align: 'right' });
    
    // Save PDF
    const fileName = `ShaikGraphix_Order_${Date.now()}.pdf`;
    doc.save(fileName);
}

// Add event listeners for real-time validation
document.addEventListener('DOMContentLoaded', function() {
    // Stickers
    const lengthInput = document.getElementById('length');
    const widthInput = document.getElementById('width');
    const quantityInput = document.getElementById('quantity');
    
    if (lengthInput) {
        lengthInput.addEventListener('input', function() {
            validateDimensions();
            updateStickerCalculateButton();
        });
    }
    
    if (widthInput) {
        widthInput.addEventListener('input', function() {
            validateDimensions();
            updateStickerCalculateButton();
        });
    }
    
    if (quantityInput) {
        quantityInput.addEventListener('input', function() {
            validateQuantity();
            updateStickerCalculateButton();
        });
    }
    
    // Business Cards
    const bcLengthInput = document.getElementById('bc-length');
    const bcWidthInput = document.getElementById('bc-width');
    const bcQuantityInput = document.getElementById('bc-quantity');
    
    if (bcLengthInput) {
        bcLengthInput.addEventListener('input', function() {
            validateBCDimensions();
        });
    }
    
    if (bcWidthInput) {
        bcWidthInput.addEventListener('input', function() {
            validateBCDimensions();
        });
    }
    
    if (bcQuantityInput) {
        bcQuantityInput.addEventListener('input', function() {
            validateBCQuantity();
        });
    }
});

