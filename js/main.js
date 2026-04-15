const roomsData = [
    { id: 1, name: "Standard Classic", type: "Standard", price: 150, description: "Elegant comfort featuring city views and premium bedding.", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Deluxe Garden", type: "Deluxe", price: 280, description: "Spacious layout with a private balcony overlooking the botanical gardens.", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Executive Suite", type: "Suite", price: 550, description: "Separate living area with floor-to-ceiling windows and marble bathroom.", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Penthouse Sky", type: "Penthouse", price: 1200, description: "The pinnacle of luxury with private pool and panoramic skyline views.", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Deluxe Ocean", type: "Deluxe", price: 320, description: "Breathtaking coastline views with a contemporary nautical aesthetic.", image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Family Grand Suite", type: "Suite", price: 650, description: "Multi-room configuration ideal for families seeking luxury and privacy.", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=800" }
];

function renderAllRooms() {
    const grid = document.getElementById('allRoomsGrid');
    if (!grid) return;

    grid.innerHTML = roomsData.map(room => `
        <div class="room-card">
            <div class="room-image-wrapper">
                <img src="${room.image}" alt="${room.name}" class="room-image">
                <div class="room-badge">${room.type}</div>
            </div>
            <div class="room-details">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--color-on-surface);">${room.name}</h3>
                    <div style="text-align: right;">
                        <span style="font-size: 1.125rem; font-weight: 800; color: var(--color-primary);">$${room.price}</span>
                        <span style="display: block; font-size: 0.75rem; color: var(--color-on-surface-variant);">/ đêm</span>
                    </div>
                </div>
                <p style="font-size: 0.875rem; color: var(--color-on-surface-variant); margin-bottom: 1.5rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${room.description}</p>
                <button class="btn-outline">Đặt phòng</button>
            </div>
        </div>
    `).join('');
}

function handleSearch(e) {
    e.preventDefault();
    const budgetInput = document.getElementById('budget');
    const typeInput = document.getElementById('roomType');

    if (!budgetInput || !typeInput) return;

    const budget = parseFloat(budgetInput.value) || Infinity;
    const type = typeInput.value;

    let recommendations = roomsData.map(room => {
        let score = 0;
        let reasons = [];

        if (room.price <= budget) {
            score += 50;
            reasons.push("Phù hợp ngân sách");
        } else if (room.price <= budget * 1.2) {
            score += 20;
        }

        if (type === "All" || room.type === type) {
            score += 50;
            reasons.push("Đúng loại phòng");
        }

        return { ...room, score, reasons };
    });

    recommendations.sort((a, b) => b.score - a.score);
    const top3 = recommendations.slice(0, 3);

    displayAIRecommendations(top3);
}

function displayAIRecommendations(rooms) {
    const aiSection = document.getElementById('aiRecommendations');
    const aiGrid = document.getElementById('aiResultsGrid');

    if (!aiSection || !aiGrid) return;

    aiSection.style.display = 'block';

    aiGrid.innerHTML = rooms.map((room, index) => {
        const isBestMatch = index === 0;

        return `
        <div style="position: relative; ${isBestMatch ? 'z-index: 10; transform: scale(1.05);' : ''}">
            ${isBestMatch ? `
                <div style="position: absolute; top: -1rem; left: 50%; transform: translateX(-50%); background: var(--ai-shimmer); background-size: var(--ai-shimmer-bg-size); padding: 0.25rem 1rem; border-radius: var(--radius-full); font-size: 0.625rem; font-weight: 900; color: var(--color-white); text-transform: uppercase; letter-spacing: 0.2em; z-index: 20; box-shadow: var(--shadow-lg);">
                    Best Match
                </div>
            ` : ''}
            <div style="background-color: rgba(37, 99, 235, 0.08); backdrop-filter: blur(12px); padding: 0.5rem; border-radius: 2rem; ${isBestMatch ? 'box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.2);' : ''}">
                <div style="background-color: var(--color-surface-container-lowest); border-radius: 1.5rem; overflow: hidden;">
                    <div style="height: 12rem; position: relative; overflow: hidden;">
                        <img src="${room.image}" alt="${room.name}" style="width: 100%; height: 100%; object-fit: cover;">
                        <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);"></div>
                        <div style="position: absolute; bottom: 1rem; left: 1rem; color: var(--color-white);">
                            <div style="font-size: 1.5rem; font-weight: 900;">${room.score}%</div>
                            <div style="font-size: 0.625rem; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 700; opacity: 0.8;">AI Match Score</div>
                        </div>
                    </div>
                    <div style="padding: 1.5rem;">
                        <h3 style="font-size: 1.125rem; font-weight: 700; margin-bottom: 0.25rem;">${room.name}</h3>
                        <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
                            ${room.reasons.map(reason => `
                                <span style="background-color: rgba(37, 99, 235, 0.05); color: var(--color-primary); font-size: 0.625rem; font-weight: 700; padding: 0.125rem 0.5rem; border-radius: var(--radius-md); border: 1px solid rgba(37, 99, 235, 0.1);">
                                    ${reason}
                                </span>
                            `).join('')}
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                            <span style="font-size: 1.5rem; font-weight: 900; color: var(--color-on-surface);">$${room.price}<span style="font-size: 0.75rem; font-weight: 400; color: var(--color-on-surface-variant);">/đêm</span></span>
                            <span class="material-symbols-outlined text-primary-fixed-dim" style="font-variation-settings: 'FILL' 1;">verified</span>
                        </div>
                        <button style="width: 100%; padding: 1rem; border-radius: 1rem; font-weight: 700; font-size: 0.875rem; transition: all 0.2s; cursor: pointer; border: none; ${isBestMatch ? 'background: var(--ai-shimmer); background-size: var(--ai-shimmer-bg-size); color: var(--color-white); box-shadow: 0 10px 15px -3px rgba(37, 99, 235, 0.3);' : 'background-color: var(--color-surface-container-high); color: var(--color-on-surface);'}">Chọn phòng này</button>
                    </div>
                </div>
            </div>
        </div>
        `;
    }).join('');

    aiSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', handleSearch);

        // Set default dates
        const checkIn = document.getElementById('checkIn');
        const checkOut = document.getElementById('checkOut');

        if (checkIn && checkOut) {
            const today = new Date().toISOString().split('T')[0];
            checkIn.value = today;

            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            checkOut.value = tomorrow.toISOString().split('T')[0];
        }
    }

    renderAllRooms();
});