// 初始化地图
let map;
let riskLayers = {};

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    initStats();
    loadRiskAlerts();
    loadCommunityTasks();
    loadRewardsShop();
    initNavigation();
});

// 初始化地图
function initMap() {
    // 创建地图实例（使用中国某城市中心坐标作为示例）
    map = L.map('risk-map-view').setView([23.1291, 113.2644], 12);
    
    // 添加底图
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // 添加示例风险区域（模拟数据）
    addRiskAreas();
}

// 添加风险区域
function addRiskAreas() {
    // 模拟高风险区域数据
    const riskAreas = [
        { lat: 23.1291, lng: 113.2644, level: 'high', name: '天河区某街道' },
        { lat: 23.1391, lng: 113.2744, level: 'very-high', name: '越秀区某社区' },
        { lat: 23.1191, lng: 113.2544, level: 'medium', name: '海珠区某区域' },
        { lat: 23.1491, lng: 113.2844, level: 'high', name: '荔湾区某街道' },
    ];
    
    riskAreas.forEach(area => {
        const color = getRiskColor(area.level);
        const circle = L.circle([area.lat, area.lng], {
            color: color,
            fillColor: color,
            fillOpacity: 0.5,
            radius: 1000
        }).addTo(map);
        
        circle.bindPopup(`
            <strong>${area.name}</strong><br>
            风险等级: ${getRiskLevelName(area.level)}<br>
            建议: 加强监测，及时清除积水
        `);
    });
}

// 获取风险颜色
function getRiskColor(level) {
    const colors = {
        'low': '#10b981',
        'medium': '#f59e0b',
        'high': '#f97316',
        'very-high': '#ef4444'
    };
    return colors[level] || colors.medium;
}

// 获取风险等级名称
function getRiskLevelName(level) {
    const names = {
        'low': '低风险',
        'medium': '中风险',
        'high': '高风险',
        'very-high': '极高风险'
    };
    return names[level] || '未知';
}

// 初始化统计数据
function initStats() {
    // 模拟数据动画
    animateNumber('total-cases', 156);
    animateNumber('high-risk-areas', 23);
    animateNumber('active-users', 1248);
}

// 数字动画
function animateNumber(elementId, target) {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// 加载风险预警
function loadRiskAlerts() {
    const alerts = [
        {
            location: '越秀区某社区',
            details: '病例数: 5例 | 蚊媒密度: 高 | 气象风险: 中',
            level: 'high'
        },
        {
            location: '天河区某街道',
            details: '病例数: 3例 | 蚊媒密度: 中 | 气象风险: 高',
            level: 'high'
        },
        {
            location: '海珠区某区域',
            details: '病例数: 2例 | 蚊媒密度: 中 | 气象风险: 中',
            level: 'medium'
        }
    ];
    
    const alertsList = document.getElementById('risk-alerts-list');
    alertsList.innerHTML = alerts.map(alert => `
        <div class="alert-item ${alert.level}">
            <div class="alert-info">
                <div class="alert-location">${alert.location}</div>
                <div class="alert-details">${alert.details}</div>
            </div>
            <div class="alert-level ${alert.level}">${getRiskLevelName(alert.level)}</div>
        </div>
    `).join('');
}

// 加载社区任务
function loadCommunityTasks() {
    const tasks = [
        {
            title: '城中村A区 - 清除积水',
            details: '发现3处积水点，需要及时清理',
            priority: 'urgent'
        },
        {
            title: '废弃地B区 - 环境整治',
            details: '蚊虫密度较高，建议进行环境消杀',
            priority: 'high'
        },
        {
            title: '地下车库C区 - 检查排水',
            details: '排水系统需要检查维护',
            priority: 'medium'
        }
    ];
    
    const tasksList = document.getElementById('community-tasks-list');
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-item">
            <div class="task-info">
                <div class="task-title">${task.title}</div>
                <div class="task-details">${task.details}</div>
            </div>
            <div class="task-priority ${task.priority}">${getPriorityName(task.priority)}</div>
        </div>
    `).join('');
}

// 获取优先级名称
function getPriorityName(priority) {
    const names = {
        'urgent': '紧急',
        'high': '高',
        'medium': '中'
    };
    return names[priority] || '低';
}

// 加载积分商城
function loadRewardsShop() {
    const rewards = [
        { icon: '🎁', name: '防疫包', points: 100 },
        { icon: '🧴', name: '驱蚊液', points: 50 },
        { icon: '📱', name: '话费券', points: 200 },
        { icon: '☕', name: '咖啡券', points: 150 },
        { icon: '🎫', name: '电影票', points: 180 },
        { icon: '🛒', name: '购物券', points: 300 }
    ];
    
    const shopGrid = document.getElementById('rewards-shop-grid');
    shopGrid.innerHTML = rewards.map(reward => `
        <div class="reward-item">
            <div class="reward-icon">${reward.icon}</div>
            <div class="reward-name">${reward.name}</div>
            <div class="reward-points">${reward.points} 积分</div>
        </div>
    `).join('');
}

// 初始化导航
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // 监听滚动，更新活动导航
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('.section, .hero');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// 更新风险数据
function updateRiskData() {
    alert('正在刷新风险数据...');
    // 这里可以添加实际的数据刷新逻辑
    setTimeout(() => {
        alert('数据已更新！');
    }, 1000);
}

// 切换图层
function toggleLayers() {
    alert('图层切换功能开发中...');
}

// 查看详情
function viewDetails(type) {
    const typeNames = {
        'village': '城中村',
        'abandoned': '废弃地',
        'garage': '地下车库',
        'old-community': '老旧小区'
    };
    alert(`查看${typeNames[type]}详细信息`);
}

// 获取当前位置
function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                document.getElementById('report-location').value = 
                    `纬度: ${lat.toFixed(6)}, 经度: ${lng.toFixed(6)}`;
                alert('位置获取成功！');
            },
            function(error) {
                alert('无法获取位置信息，请手动输入地址');
            }
        );
    } else {
        alert('您的浏览器不支持地理位置服务');
    }
}

// 提交上报
function submitReport(event) {
    event.preventDefault();
    
    const reportType = document.getElementById('report-type').value;
    const location = document.getElementById('report-location').value;
    const description = document.getElementById('report-description').value;
    
    if (!reportType || !location) {
        alert('请填写必填项');
        return;
    }
    
    // 模拟提交
    alert('上报成功！感谢您的贡献，您获得了10积分！');
    
    // 更新统计数据
    const currentReports = parseInt(document.getElementById('my-reports').textContent) || 0;
    const currentPoints = parseInt(document.getElementById('my-points').textContent) || 0;
    
    document.getElementById('my-reports').textContent = currentReports + 1;
    document.getElementById('my-points').textContent = currentPoints + 10;
    
    // 重置表单
    document.getElementById('report-form').reset();
}

