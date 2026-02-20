document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    setInterval(updateTime, 1000);
    
    initCubeNavigation();
    initAppSystem();
    initStartMenu();
    initWidgets();
    initSearch();
    initGlobalControls(); // Fixed missing function call
});

// Time & Date System
function updateTime() {
    const clockEl = document.getElementById('clock');
    const dateEl = document.getElementById('date');
    if (!clockEl || !dateEl) return;
    
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// 3D Cube navigation
function initCubeNavigation() {
    const cube = document.getElementById('workspace-cube');
    const switchBtn = document.getElementById('main-switch-btn');
    if (!cube || !switchBtn) return;
    
    let isPersonal = true;
    const toggle = () => {
        cube.className = isPersonal ? 'cube show-right' : 'cube show-front';
        switchBtn.innerHTML = isPersonal ? `<span>💼</span> Switch Desktop <span>•••</span>` : `<span>👤</span> Switch Desktop <span>•••</span>`;
        isPersonal = !isPersonal;
    };

    switchBtn.addEventListener('click', toggle);
    document.querySelectorAll('.switch-inner-btn').forEach(btn => {
        btn.onclick = (e) => { e.stopPropagation(); toggle(); };
    });
}

// Start Menu Logic
function initStartMenu() {
    const startBtn = document.getElementById('start-btn');
    const startMenu = document.getElementById('start-menu');
    
    if (!startBtn || !startMenu) return;

    startBtn.onclick = (e) => {
        e.stopPropagation();
        startMenu.classList.toggle('hidden');
    };

    document.addEventListener('click', (e) => {
        if (!startMenu.contains(e.target) && e.target !== startBtn) {
            startMenu.classList.add('hidden');
        }
    });

    startMenu.querySelectorAll('.power-btns span').forEach(btn => {
        btn.onclick = () => alert('NovaSphere System Command: ' + btn.getAttribute('title'));
    });
}

// Window & App Logic
let zIndex = 1100;

const apps = {
    'photos': { title: 'Nova Photos', icon: '🖼️', content: '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:15px;"><div class="glass-widget" style="aspect-ratio:1"></div><div class="glass-widget" style="aspect-ratio:1"></div><div class="glass-widget" style="aspect-ratio:1"></div></div>' },
    'ps': { title: 'Photoshop Cloud', icon: 'Ps', content: '<div style="background:#111;height:100%;display:flex;align-items:center;justify-content:center;color:#444;font-size:2rem;">🎨</div>' },
    'social': { title: 'Nebula Social', icon: '💬', content: '<div style="opacity:0.6;padding:20px;">No new signals from Andromeda.</div>' },
    'calendar': { title: 'Stellar Calendar', icon: '🗓️', content: '<div style="text-align:center;font-size:3rem;padding:40px;">23</div><div style="text-align:center;opacity:0.6">April 2026</div>' },
    'music': { title: 'Stellar Music', icon: '🎵', content: '<h3>Track: Stellar Drift</h3><p>Artist: Saiya Synth</p><progress value="35" max="100" style="width:100%"></progress>' },
    'notes': { title: 'Quantum Notes', icon: '📝', content: '<textarea style="width:100%;height:100%;background:transparent;color:inherit;border:none;outline:none;" placeholder="Write..."></textarea>' },
    'settings': { title: 'Control Center', icon: '⚙️', content: '<div style="display:flex;flex-direction:column;gap:10px;"><div>WiFi: Nova_Net_5G</div><div>BT: Active</div><div>Theme: Cosmic</div></div>' },
    'terminal': { title: 'Nova Terminal', icon: '💻', content: '<div style="font-family:monospace;color:#00ff00;background:#000;height:100%;padding:15px;border-radius:10px;">nova-sphere:~$ _</div>' },
    'files': { title: 'Galaxy Files', icon: '📂', content: '<ul><li>Documents</li><li>Images</li><li>Cloud_Store</li></ul>' },
    'trash': { title: 'Void Bin', icon: '🗑️', content: '<div style="text-align:center;padding:40px;opacity:0.4;">Void is empty.</div>' },
    'sketch': { title: 'Sketch Pro', icon: 'Sk', content: '<div style="height:100%;border:2px dashed #444;border-radius:15px;display:flex;align-items:center;justify-content:center;color:#444;">[ Sketch Area ]</div>' },
    'notion': { title: 'Nebula Docs', icon: 'Nt', content: '<div style="padding:20px;"><h2>Meeting Notes</h2><p>Synthesizing workspace patterns...</p></div>' },
    'slack': { title: 'Slack Space', icon: 'Sl', content: '<div>#general<br>Welcome to the quadrant.</div>' },
    'zoom': { title: 'Void Meeting', icon: 'Zm', content: '<div style="background:#000;height:100%;display:flex;align-items:center;justify-content:center;color:white;">Connecting...</div>' },
    'mail': { title: 'Nebula Mail', icon: '📧', content: '<div style="opacity:0.6">Zero new transmissions.</div>' }
};

function initAppSystem() {
    window.openApp = (appId) => {
        const layer = document.getElementById('windows-layer');
        if (!layer) return;

        document.getElementById('start-menu').classList.add('hidden');

        if (document.querySelector(`.window[data-app="${appId}"]`)) {
            const existing = document.querySelector(`.window[data-app="${appId}"]`);
            existing.style.zIndex = ++zIndex;
            existing.style.display = 'flex';
            return;
        }

        const app = apps[appId] || { title: appId.toUpperCase(), icon: '⚙️', content: `Loading ${appId}...` };
        const win = document.createElement('div');
        win.className = 'window';
        win.dataset.app = appId;
        win.style.zIndex = ++zIndex;
        win.style.top = (100 + (Math.random() * 50)) + 'px';
        win.style.left = (400 + (Math.random() * 50)) + 'px';

        win.innerHTML = `
            <div class="window-header">
                <div class="window-title"><span>${app.icon}</span> ${app.title}</div>
                <div class="window-controls">
                    <div class="win-btn min"></div>
                    <div class="win-btn close"></div>
                </div>
            </div>
            <div class="window-content">${app.content}</div>
        `;

        const updateTaskbar = () => {
            const container = document.getElementById('active-taskbar-apps');
            if (!container) return;
            container.innerHTML = '';
            document.querySelectorAll('.window').forEach(w => {
                const id = w.dataset.app;
                if (!w.style.display || w.style.display !== 'none') {
                   const icon = apps[id] ? apps[id].icon : '⚙️';
                   const tag = document.createElement('div');
                   tag.className = 'pinned-icon';
                   tag.textContent = icon;
                   tag.onclick = () => openApp(id);
                   container.appendChild(tag);
                }
            });
        };

        win.querySelector('.close').onclick = () => {
            win.style.transform = 'scale(0.9) translateY(20px)'; win.style.opacity = '0';
            setTimeout(() => { win.remove(); updateTaskbar(); }, 300);
        };
        win.querySelector('.min').onclick = () => {
            win.style.display = 'none';
            updateTaskbar();
        };
        
        const header = win.querySelector('.window-header');
        header.onmousedown = (e) => {
            let sx = e.clientX, sy = e.clientY;
            document.onmousemove = (m) => {
                let dx = m.clientX - sx, dy = m.clientY - sy;
                win.style.top = (win.offsetTop + dy) + 'px';
                win.style.left = (win.offsetLeft + dx) + 'px';
                sx = m.clientX; sy = m.clientY;
            };
            document.onmouseup = () => document.onmousemove = null;
        };

        win.onmousedown = () => win.style.zIndex = ++zIndex;
        layer.appendChild(win);
        updateTaskbar();
    };
}

function initWidgets() {
    document.querySelectorAll('.todo-list input').forEach(cb => {
        cb.onchange = () => cb.parentElement.style.opacity = cb.checked ? '0.4' : '1';
    });
    
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.onclick = (e) => {
            document.body.classList.toggle('light-theme');
            e.target.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
        };
    }
}

function initSearch() {
    const input = document.querySelector('.search-bar input');
    if (input) {
        input.onkeypress = (e) => {
            if (e.key === 'Enter') {
                const q = input.value.toLowerCase();
                for (let k in apps) {
                    if (apps[k].title.toLowerCase().includes(q)) {
                        openApp(k); input.value = ''; return;
                    }
                }
            }
        };
    }
}

function initGlobalControls() {
    const closeAll = document.getElementById('close-all-btn');
    if (closeAll) {
        closeAll.onclick = () => {
            document.querySelectorAll('.window').forEach(w => {
                w.style.transform = 'scale(0.9) translateY(20px)'; w.style.opacity = '0';
                setTimeout(() => w.remove(), 300);
            });
            setTimeout(() => {
                const container = document.getElementById('active-taskbar-apps');
                if (container) container.innerHTML = '';
            }, 350);
        };
    }
}
