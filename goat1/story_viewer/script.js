
// RDF Data translated to Nodes and Edges
const nodes = new vis.DataSet([
    // Principal Nodes
    { id: 'Seguin', label: '👴 스갱 아저씨\n(Seguin)', group: 'person', shape: 'box' },
    { id: 'Blanquette', label: '🐐 블랑케트\n(Blanquette)', group: 'goat', shape: 'box' },
    { id: 'Wolf', label: '🐺 늑대\n(Wolf)', group: 'wolf', shape: 'box' },
    { id: 'Mountain', label: '⛰️ 루베롱 산\n(Mountain)', group: 'place', shape: 'box' },

    // Attribute/Literal Nodes
    { id: 'desc_seguin', label: '불운한 염소 주인', group: 'literal' },
    { id: 'char_blanquette_1', label: '자유를 꿈꿈', group: 'literal' },
    { id: 'char_blanquette_2', label: '용감함', group: 'literal' },
    { id: 'desc_blanquette', label: '흰 털을 가진\n일곱 번째 염소', group: 'literal' },
    { id: 'desc_wolf', label: '밤새 싸워 승리한\n포식자', group: 'literal' },
    { id: 'desc_mountain', label: '자유의 공간이자\n위험한 곳', group: 'literal' },
]);

const edges = new vis.DataSet([
    // Seguin Relationships
    { from: 'Seguin', to: 'Blanquette', label: '주인이다 (owns)', arrows: 'to' },
    { from: 'Seguin', to: 'desc_seguin', label: '설명 (description)', arrows: 'to', dashes: true, color: { color: '#ccc' } },

    // Blanquette Relationships
    { from: 'Blanquette', to: 'Seguin', label: '도망침 (escapedFrom)', arrows: 'to', color: { color: '#e74c3c' } },
    { from: 'Blanquette', to: 'Mountain', label: '위치함 (location)', arrows: 'to' },
    { from: 'Blanquette', to: 'Mountain', label: '동경함 (admired)', arrows: 'to', color: { color: '#e74c3c' } },
    { from: 'Blanquette', to: 'Wolf', label: '싸움 (foughtWith)', arrows: 'to', color: { color: '#e74c3c' } },
    { from: 'Blanquette', to: 'char_blanquette_1', label: '성격 (character)', arrows: 'to', dashes: true, color: { color: '#ccc' } },
    { from: 'Blanquette', to: 'char_blanquette_2', label: '성격 (character)', arrows: 'to', dashes: true, color: { color: '#ccc' } },
    { from: 'Blanquette', to: 'desc_blanquette', label: '설명 (description)', arrows: 'to', dashes: true, color: { color: '#ccc' } },

    // Wolf Relationships
    { from: 'Wolf', to: 'Mountain', label: '에 산다 (livesIn)', arrows: 'to' },
    { from: 'Wolf', to: 'Blanquette', label: '적대적임 (enemyOf)', arrows: 'to', color: { color: '#2c3e50' } },
    { from: 'Wolf', to: 'Blanquette', label: '잡아먹음 (ate)', arrows: 'to', width: 3, color: { color: '#000' } },
    { from: 'Wolf', to: 'desc_wolf', label: '설명 (description)', arrows: 'to', dashes: true, color: { color: '#ccc' } },

    // Mountain Relationships
    { from: 'Mountain', to: 'desc_mountain', label: '설명 (description)', arrows: 'to', dashes: true, color: { color: '#ccc' } },
]);

// Configuration for generating the graph
const container = document.getElementById('mynetwork');
const data = {
    nodes: nodes,
    edges: edges
};
const options = {
    nodes: {
        font: { face: 'Gaegu', size: 20 },
        borderWidth: 2,
        shadow: true
    },
    edges: {
        font: { face: 'Gaegu', size: 14, align: 'middle' },
        arrows: { to: { enabled: true, scaleFactor: 1, type: 'arrow' } },
        smooth: { type: 'dynamic' }
    },
    groups: {
        person: { color: { background: '#FFD700', border: '#FFA500' }, font: { color: '#000' } },
        goat: { color: { background: '#FFFFFF', border: '#333333' }, font: { color: '#000' } },
        wolf: { color: { background: '#555555', border: '#000000' }, font: { color: '#fff' } },
        place: { color: { background: '#4ECDC4', border: '#2980b9' }, font: { color: '#000' } },
        literal: { shape: 'ellipse', color: { background: '#f8c291', border: '#e55039' }, font: { size: 14, color: '#333' }, borderWidth: 1 }
    },
    physics: {
        barnesHut: { gravitationalConstant: -2000, centralGravity: 0.3, springLength: 200, springConstant: 0.04, damping: 0.09, avoidOverlap: 0.1 },
        stabilization: { iterations: 150 }
    },
    interaction: { hover: true, tooltipDelay: 200 }
};

// Initialize Network
const network = new vis.Network(container, data, options);

// --- Chatbot Logic ---

const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function askQuestion(question) {
    userInput.value = question;
    sendMessage();
}

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    // Add User Message
    addMessage(text, 'user-message');
    userInput.value = '';

    // Scroll to bottom
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // Simulate Bot Response
    setTimeout(() => {
        const response = generateResponse(text);
        addMessage(response, 'bot-message');
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 500);
}

function addMessage(text, className) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${className}`;
    msgDiv.innerHTML = text;
    chatWindow.appendChild(msgDiv);
}

function generateResponse(input) {
    // Simple Keyword matching logic for elementary school level

    // Normalizing input
    const query = input.toLowerCase();

    // 1. Specific "Reason" Questions (Harder to get from pure triples without inference)
    if (query.includes('가둔 이유') || (query.includes('왜') && query.includes('가뒀'))) {
        return "스갱 아저씨는 블랑케트가 늑대에게 잡아먹힐까 봐 걱정되어서 가뒀어요. 스갱 아저씨는 블랑케트를 지키고 싶었답니다. 🛡️";
    }
    if (query.includes('왜') && query.includes('도망')) {
        return "블랑케트는 산에서의 자유를 꿈꿨기 때문이에요. '자유를 꿈꿈'이라는 동그라미가 보이시나요? 🌿";
    }
    if (query.includes('왜') && query.includes('싸웠')) {
        return "블랑케트는 살기 위해 늑대와 용감하게 싸웠어요. 밤새도록 포기하지 않았답니다! ⚔️";
    }

    // 2. Entity Lookups
    if (query.includes('스갱') || query.includes('아저씨')) {
        return "👴 스갱 아저씨는 블랑케트의 주인이에요. 염소들을 너무 사랑하지만, 염소들이 자꾸 떠나가서 슬픈 분이랍니다.";
    }
    if (query.includes('블랑케트') || query.includes('염소')) {
        return "🐐 블랑케트는 하얀 털을 가진 예쁜 아기 염소예요. 용감하고 자유를 사랑하는 성격이랍니다.";
    }
    if (query.includes('늑대')) {
        return "🐺 늑대는 산속에 사는 무서운 동물이에요. 블랑케트의 적이기도 하죠.";
    }
    if (query.includes('산') || query.includes('루베롱')) {
        return "⛰️ 루베롱 산은 아름답지만 늑대가 사는 위험한 곳이기도 해요. 블랑케트가 가고 싶어 했던 곳이죠.";
    }

    // 3. Fallback using Graph Data
    // Try to find if any node label matches
    const allNodes = nodes.get();
    for (const node of allNodes) {
        // Simple approximation: check if label contains part of the query
        // Clean label of emojies and newlines for checking
        const cleanLabel = node.label.replace(/[\n\r]/g, ' ').replace(/[^\w가-힣\s]/g, '');
        const keywords = cleanLabel.split(' ').filter(k => k.length > 1);

        for (const k of keywords) {
            if (query.includes(k)) {
                // Found a matching node, list meaningful connections
                const connectedEdges = edges.get().filter(e => e.from === node.id || e.to === node.id);
                // Just return a generic info message about this node
                return `음, '${k}'에 대해 궁금하구나! 그래프에서 관련된 화살표가 ${connectedEdges.length}개 있어. 그래프를 한번 자세히 봐볼까? 🧐`;
            }
        }
    }

    // Default
    return "미안해, 아직 내가 모르는 이야기야. '스갱 아저씨'나 '늑대'에 대해 물어봐 줄래? 🤔";
}
