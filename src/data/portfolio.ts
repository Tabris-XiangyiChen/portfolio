type LocalizedText = {
	en: string;
	cn: string;
};

type ProjectMetric = {
	label: string;
	labelCn: string;
	value: string;
	valueCn: string;
};

type EducationItem = {
	school: string;
	schoolCn: string;
	degree: string;
	degreeCn: string;
	period: string;
	focus: string;
	focusCn: string;
};

type ProjectMediaClip = {
	sectionId?: string;
	title: string;
	titleCn: string;
	label: string;
	labelCn: string;
	videoFile: string;
	description: string;
	descriptionCn: string;
	points: LocalizedText[];
};

type ProjectComparisonOption = {
	label: string;
	labelCn: string;
	videoFile: string;
	description: string;
	descriptionCn: string;
};

type ProjectComparisonClip = {
	sectionId?: string;
	title: string;
	titleCn: string;
	label: string;
	labelCn: string;
	description: string;
	descriptionCn: string;
	options: ProjectComparisonOption[];
	points: LocalizedText[];
};

type ProjectDetailSection = {
	id: string;
	eyebrow: string;
	eyebrowCn: string;
	title: string;
	titleCn: string;
	description: string;
	descriptionCn: string;
};

export type PortfolioProject = {
	id: string;
	slug: string;
	title: string;
	titleCn: string;
	subtitle: string;
	subtitleCn: string;
	type: string;
	typeCn: string;
	role: string;
	roleCn: string;
	image: string;
	previewGif: string;
	previewVideo?: string;
	videoFile: string;
	videoUrl: string;
	visual: 'ocean' | 'tank' | 'renderer' | 'dx12';
	summary: string;
	summaryCn: string;
	tags: string[];
	metrics: ProjectMetric[];
	highlights: LocalizedText[];
	detailSections?: ProjectDetailSection[];
	mediaClips?: ProjectMediaClip[];
	comparisonClips?: ProjectComparisonClip[];
};

export const profile = {
	name: 'Xiangyi Chen',
	nameCn: '陈相屹',
	role: 'Game Engineering Portfolio',
	roleCn: '游戏工程作品集',
	headline: 'UE5 C++ gameplay systems, real-time rendering, and graphics programming projects.',
	headlineCn: '展示 UE5 C++ 玩法系统、实时渲染和底层图形编程项目。',
	intro:
		'I am a game engineering graduate focused on Unreal Engine, C++ gameplay systems, rendering, and graphics programming. This portfolio is designed to make each project easy to inspect through media, responsibilities, and implementation notes.',
	introCn:
		'我是一名游戏工程方向硕士毕业生，主要关注 Unreal Engine、C++ 玩法系统、实时渲染和图形底层实现。这个作品集会用项目画面、个人职责和实现拆解，让 HR 和面试官都能快速理解我做过什么、解决了什么问题。',
	email: '1113064699@qq.com',
	github: 'https://github.com/Tabris-XiangyiChen',
	resumeUrl: 'assets/documents/XiangyiChen_GameEngine_CV_zh.pdf',
};

export const educationExperience: EducationItem[] = [
	{
		school: 'University of Warwick',
		schoolCn: '华威大学',
		degree: 'Games Engineering, MSc',
		degreeCn: 'Games Engineering, MSc',
		period: '2025.09 - 2026.12',
		focus: 'Game engine, advanced computer graphics, real-time rendering, simulation systems',
		focusCn: '游戏引擎、高级计算机图形学、实时渲染、模拟系统',
	},
	{
		school: 'Harbin Engineering University',
		schoolCn: '哈尔滨工程大学',
		degree: 'Software Engineering, BEng',
		degreeCn: '软件工程 本科',
		period: '2019.09 - 2023.07',
		focus: 'Data structures, operating systems, software engineering, computer networks',
		focusCn: '数据结构、操作系统、软件工程、计算机网络',
	},
];

export const uiText = {
	languageShortCn: '中文',
	languageShortEn: 'EN',
	education: { en: 'Education', cn: '教育背景' },
	resume: { en: 'Resume', cn: '简历' },
	viewProjects: { en: 'View Projects', cn: '查看项目' },
	contact: { en: 'Contact', cn: '联系我' },
	viewDetails: { en: 'View Details', cn: '查看详情' },
	selectedProjects: { en: 'Selected Projects', cn: '项目展示' },
	selectedProjectsTitle: {
		en: 'Animated previews for the work that matters most',
		cn: '用动态预览快速理解每个项目',
	},
	selectedProjectsBody: {
		en: 'Each card opens a project detail page. Video previews are used when available; static images and styled placeholders remain as fallback media.',
		cn: '每个卡片都可以进入详情页。已有素材会优先显示动态视频预览，没有素材的项目会先使用占位视觉，后续只需要替换媒体文件。',
	},
	techStack: { en: 'Tech Stack', cn: '技能栈' },
	techTitle: { en: 'Focused technical strengths', cn: '核心技术方向' },
	about: { en: 'About', cn: '关于我' },
	aboutTitle: {
		en: 'Game systems, rendering, and engine-level practice.',
		cn: '我关注玩法系统、渲染技术和引擎层工程实践。',
	},
	aboutBody: {
		en: 'I want this portfolio to show not only what I made, but also what engineering problems each project solved: how gameplay data is organized, how systems are decoupled, how rendering techniques are implemented, and how results can be evaluated.',
		cn: '我希望这个作品集不只是展示“做过什么”，也能说明每个项目里解决了什么工程问题：玩法数据如何组织，系统之间如何解耦，渲染算法如何落地，以及效果和性能如何被验证。',
	},
	contactTitle: {
		en: 'Open to game engine and graphics roles.',
		cn: '希望寻找游戏客户端、引擎、图形渲染相关岗位。',
	},
	contactBody: {
		en: 'You can continue through email, GitHub, or the attached resume.',
		cn: '如果你正在查看这个网站，可以通过邮箱、GitHub 或简历继续了解我的项目。',
	},
	backHome: { en: 'Back Home', cn: '返回首页' },
	allProjects: { en: 'All Projects', cn: '全部项目' },
	myRole: { en: 'My Role', cn: '我的职责' },
	keyMetrics: { en: 'Key Metrics', cn: '关键信息' },
	technicalHighlights: { en: 'Technical Highlights', cn: '技术亮点' },
	demonstrates: { en: 'What this project demonstrates', cn: '这个项目体现了什么能力' },
	mediaBreakdown: { en: 'Project Breakdown', cn: '项目拆解' },
	mediaBreakdownBody: {
		en: 'Short clips are grouped by gameplay and technical responsibility, so the project can be understood from both player-facing behavior and implementation work.',
		cn: '这里把演示视频按玩法和技术职责拆开，让 HR 能先看懂项目效果，也让技术面试官能继续追到实现重点。',
	},
	continue: { en: 'Continue', cn: '继续浏览' },
	otherProjects: { en: 'Other project dossiers', cn: '其他项目详情' },
	watchVideo: { en: 'Watch Video', cn: '观看视频' },
	videoReady: { en: 'Playable Demo', cn: '可播放演示' },
	mediaPreview: { en: 'Media Preview', cn: '项目画面' },
};

export const navItems = [
	{ href: '#home', label: 'Home', labelCn: '主页' },
	{ href: '#projects', label: 'Projects', labelCn: '项目' },
	{ href: '#tech-stack', label: 'Tech Stack', labelCn: '技能' },
	{ href: '#about', label: 'About', labelCn: '关于' },
	{ href: '#contact', label: 'Contact', labelCn: '联系' },
];

export const heroStats = [
	{
		label: 'Primary Stack',
		labelCn: '主要技术',
		value: 'UE5 / C++ / HLSL',
		valueCn: 'UE5 / C++ / HLSL',
	},
	{
		label: 'Focus',
		labelCn: '求职方向',
		value: 'Engine · Rendering · Gameplay',
		valueCn: '引擎 · 渲染 · 玩法',
	},
	{
		label: 'Showcase Format',
		labelCn: '展示方式',
		value: 'Video Previews + Detail Pages',
		valueCn: '视频预览 + 详情页',
	},
];

export const skillGroups = [
	{
		title: 'Programming Languages',
		titleCn: '编程语言',
		code: 'CORE.LANG',
		items: ['C++', 'Python', 'HLSL'],
	},
	{
		title: 'Unreal Engine Systems',
		titleCn: 'Unreal Engine',
		code: 'ENGINE.RENDER',
		items: ['UE5 C++', 'RDG', 'Compute Shader', 'DataAsset / DataTable', 'Niagara', 'UMG'],
	},
	{
		title: 'Rendering & Optimization',
		titleCn: '渲染与性能优化',
		code: 'GRAPHICS.CORE',
		items: [
			'DirectX 12',
			'PBR',
			'Ray Tracing',
			'BVH / MIS',
			'FFT Ocean',
			'Soft Rasterization',
			'SIMD / Multithreading',
			'RenderDoc',
		],
	},
];

export const projects: PortfolioProject[] = [
	{
		id: '01',
		slug: 'fishing-master',
		title: 'Fishing Master',
		titleCn: 'Fishing Master',
		subtitle: 'FFT Ocean Rendering & Fishing Gameplay',
		subtitleCn: '海面模拟与钓鱼玩法实现',
		type: 'Personal Project',
		typeCn: '个人项目',
		role: 'Gameplay / Rendering Programmer',
		roleCn: '玩法与渲染程序',
		image: 'assets/projects/fishing-master/cover.png',
		previewGif: 'assets/projects/fishing-master/preview.gif',
		previewVideo: 'assets/projects/fishing-master/videos/home-loop.mp4',
		videoFile: 'assets/projects/fishing-master/videos/fishing-demo.mp4',
		videoUrl: '',
		visual: 'ocean',
		summary:
			'An Unreal Engine 5 fishing project that connects boat navigation, QTE fishing, Fever Mode, bomb harvesting, and GPU FFT ocean rendering into one playable loop.',
		summaryCn:
			'基于 UE5 C++ 实现开放海面钓鱼玩法，将船只移动、QTE 钓鱼、Fever Mode、炸弹捕鱼和 GPU FFT Ocean 海面渲染整合成完整可玩的循环。',
		tags: ['UE5', 'C++', 'HLSL', 'RDG', 'Compute Shader', 'FFT Ocean', 'Single Layer Water'],
		metrics: [
			{ label: 'Ocean', labelCn: '海面模拟', value: 'JONSWAP', valueCn: 'JONSWAP' },
			{
				label: 'Pipeline',
				labelCn: '渲染流程',
				value: 'Compute Shader',
				valueCn: 'Compute Shader',
			},
			{ label: 'Gameplay', labelCn: '玩法循环', value: 'Fishing Loop', valueCn: 'Fishing Loop' },
		],
		highlights: [
			{
				en: 'Built the playable loop around boat navigation, fish swarms, QTE catches, Fever Mode, bomb harvesting, quest progress, and HUD updates.',
				cn: '围绕船只移动、鱼群、QTE 捕获、Fever Mode、炸弹捕鱼、任务进度和 HUD 更新搭建完整玩法循环。',
			},
			{
				en: 'Used DataTable and DataAsset to organize fish species, swarm behavior, QTE timing, quest objectives, and tuning parameters.',
				cn: '使用 DataTable / DataAsset 组织鱼类数据、鱼群行为、QTE 时间窗口、任务目标和玩法调参数据。',
			},
			{
				en: 'Implemented an FFT ocean pipeline with JONSWAP spectrum generation, RDG compute passes, Butterfly IFFT, displacement and normal LUTs, and Single Layer Water shading.',
				cn: '实现 FFT Ocean 管线：JONSWAP 频谱生成、RDG Compute Shader、Butterfly IFFT、位移/法线 LUT，以及 Single Layer Water 着色。',
			},
		],
		mediaClips: [
			{
				title: 'Fishing Loop',
				titleCn: '钓鱼玩法循环',
				label: 'Main Demo',
				labelCn: '主要演示',
				videoFile: 'assets/projects/fishing-master/videos/fishing-demo.mp4',
				description:
					'Shows the basic player-facing loop: approach a fish swarm, trigger rod interaction, complete QTE timing, and update progress through the HUD.',
				descriptionCn:
					'展示最核心的玩家流程：驾驶船靠近鱼群，触发鱼竿交互，通过 QTE 完成捕获，并在 HUD 中更新任务进度。',
				points: [
					{
						en: 'QTE timing is driven by fish data, so different fish can use different catch windows without rewriting gameplay code.',
						cn: 'QTE 时间窗口由鱼类数据驱动，不同鱼可以配置不同捕获区间，不需要重写玩法代码。',
					},
					{
						en: 'Rod state, catch result, quest progress, and UI feedback are connected as a complete gameplay flow.',
						cn: '鱼竿状态、捕获结果、任务进度和 UI 反馈被串成一个完整流程。',
					},
				],
			},
			{
				title: 'Fever Mode',
				titleCn: 'Fever Mode',
				label: 'Reward State',
				labelCn: '奖励状态',
				videoFile: 'assets/projects/fishing-master/videos/fever-mode.mp4',
				description:
					'Demonstrates the reward state after consecutive perfect catches, temporarily reducing friction and making the fishing loop faster.',
				descriptionCn:
					'展示连续 Perfect 捕获后的奖励状态，短时间内降低操作压力，让钓鱼节奏明显加快。',
				points: [
					{
						en: 'Perfect catches accumulate toward Fever Mode, creating a clear reward for precise QTE input.',
						cn: 'Perfect 捕获会累计进入 Fever Mode，让精准输入有明确奖励。',
					},
					{
						en: 'The boat broadcasts Fever state changes to rods and UI so the mode can affect multiple systems at once.',
						cn: '船只将 Fever 状态同步给鱼竿和 UI，使一个状态能同时影响多个系统。',
					},
				],
			},
			{
				title: 'Bomb Harvesting',
				titleCn: '炸弹捕鱼',
				label: 'Risk / Reward',
				labelCn: '风险收益',
				videoFile: 'assets/projects/fishing-master/videos/bomb-gameplay.mp4',
				description:
					'Shows an alternative harvesting method: the player can throw a bomb to collect quickly, but it consumes the fish swarm and changes the reward outcome.',
				descriptionCn:
					'展示另一种捕鱼方式：玩家可以投掷炸弹快速收集，但会摧毁鱼群并改变收益结果。',
				points: [
					{
						en: 'Bomb logic is connected with swarm state, floating fish visuals, collection, VFX, and sound feedback.',
						cn: '炸弹逻辑连接鱼群状态、漂浮鱼表现、收集逻辑、特效和音效反馈。',
					},
					{
						en: 'This makes the project more than a single QTE prototype by adding a tactical choice to the loop.',
						cn: '它让项目不只是单一 QTE 原型，而是在循环中加入了取舍选择。',
					},
				],
			},
			{
				title: 'Boat And Ocean Feedback',
				titleCn: '船只与海面反馈',
				label: 'Rendering Link',
				labelCn: '渲染联动',
				videoFile: 'assets/projects/fishing-master/videos/boat-steering.mp4',
				description:
					'Shows the boat moving across the open water. In the implementation, the boat behavior is presented together with the ocean shader rather than as a separate isolated demo.',
				descriptionCn:
					'展示船只在开放海面上的移动效果。这个素材可以和海面渲染说明放在一起，强调船体表现和海面 Shader 是一起服务玩法场景的。',
				points: [
					{
						en: 'The ocean implementation uses GPU compute passes to produce displacement and normal data for the water material.',
						cn: '海面实现通过 GPU Compute Shader 生成位移和法线数据，再供水面材质使用。',
					},
					{
						en: 'A future close-up ocean capture would make the FFT water work easier to read visually on the homepage.',
						cn: '后续如果补录低机位海面近景，会更容易在首页直接看出 FFT Ocean 的效果。',
					},
				],
			},
		],
	},
	{
		id: '02',
		slug: 'tank-combat-system',
		title: 'Tank Combat System',
		titleCn: '坦克战斗系统',
		subtitle: 'Data-driven Weapons, Health Events, Orbital Strike & VFX',
		subtitleCn: '数据驱动武器、生命值事件、轨道打击和战斗特效',
		type: 'Team Project',
		typeCn: '多人团队项目',
		role: 'Responsible for weapon system, health component, Orbital Strike, and combat VFX integration',
		roleCn: '负责武器系统、Health Component、Orbital Strike 和战斗 VFX 接入',
    image: 'assets/projects/tank-combat-system/cover.png',
		previewGif: '',
		previewVideo: 'assets/projects/tank-combat-system/videos/combat-overview.mp4',
		videoFile: 'assets/projects/tank-combat-system/videos/combat-overview.mp4',
		videoUrl: '',
		visual: 'tank',
		summary:
			'A team project contribution focused on reusable combat systems: data-driven weapons, a shared health component, damage-driven smoke feedback, projectile and hitscan firing, and an Orbital Strike skill.',
		summaryCn:
			'这是团队项目中的战斗系统部分，我主要负责可复用的武器系统、Health Component、受伤冒烟反馈、Projectile / Hitscan 开火逻辑，以及 Orbital Strike 技能。',
		tags: ['UE5', 'C++', 'DataAsset', 'Damage Framework', 'Niagara', 'FSM', 'Multicast Delegates'],
		metrics: [
			{
				label: 'Weapon',
				labelCn: '武器系统',
				value: 'Hitscan / Projectile',
				valueCn: 'Hitscan / Projectile',
			},
			{
				label: 'Damage',
				labelCn: '伤害处理',
				value: 'Health Component',
				valueCn: 'Health Component',
			},
			{ label: 'Skill', labelCn: '技能模块', value: 'Orbital Strike', valueCn: 'Orbital Strike' },
		],
		highlights: [
			{
				en: 'Built a data-driven weapon module with UWeaponManagerComponent and weapon DataAssets, supporting both player tanks and AI enemies.',
				cn: '使用 UWeaponManagerComponent 和武器 DataAsset 搭建数据驱动武器模块，使玩家坦克和 AI 敌人都能复用同一套开火逻辑。',
			},
			{
				en: 'Implemented a reusable Health Component based on Unreal Damage Framework, broadcasting health changes to trigger UI and smoke VFX without hard coupling.',
				cn: '基于 UE Damage Framework 实现可复用 Health Component，通过事件广播触发 UI 和冒烟 VFX，减少系统硬引用。',
			},
			{
				en: 'Implemented the Orbital Strike skill as a state machine with tracking, locking, dropping, radial damage, decal feedback, and Niagara impact effects.',
				cn: '用 FSM 实现 Orbital Strike 技能流程，包括追踪、锁定、投放、范围伤害、地面预警 Decal 和 Niagara 爆炸表现。',
			},
		],
		mediaClips: [
			{
				title: 'Combat Overview',
				titleCn: '整体战斗演示',
				label: 'Main Demo',
				labelCn: '主要演示',
				videoFile: 'assets/projects/tank-combat-system/videos/combat-overview.mp4',
				description:
					'Shows the combat module in context: tank movement, weapon firing, projectile feedback, enemy engagement, and visual effects working together in a playable scene.',
				descriptionCn:
					'展示战斗模块在实际场景中的整体效果：坦克移动、武器开火、弹道反馈、敌人交战和特效表现同时运作。',
				points: [
					{
						en: 'This clip is best for the homepage because it communicates the project immediately without requiring technical context.',
						cn: '这段最适合放在首页，因为不用解释技术细节，也能立刻看出这是坦克战斗项目。',
					},
					{
						en: 'The page keeps the team-project boundary clear by describing this as the combat-system contribution rather than the full game.',
						cn: '页面会明确这是团队项目中的战斗系统贡献，而不是把整个游戏都写成个人完成。',
					},
				],
			},
			{
				title: 'Weapon System',
				titleCn: '武器系统',
				label: 'Projectile / Hitscan',
				labelCn: '开火逻辑',
				videoFile: 'assets/projects/tank-combat-system/videos/main-cannon.mp4',
				description:
					'Demonstrates cannon fire and target interaction. The implementation separates weapon data from firing logic so designers can tune damage, sockets, ammo, sounds, and VFX through assets.',
				descriptionCn:
					'展示主炮开火和目标交互。实现上将武器数据与开火逻辑分离，伤害、枪口 Socket、弹药、音效和 VFX 都可以通过资产配置。',
				points: [
					{
						en: 'Projectile weapons use deferred spawning so projectile instances receive damage and configuration before BeginPlay.',
						cn: 'Projectile 武器使用 deferred spawning，让弹体在 BeginPlay 前拿到伤害和配置数据。',
					},
					{
						en: 'Hitscan weapons use line tracing and Unreal damage application for immediate hit feedback.',
						cn: 'Hitscan 武器通过 Line Trace 和 UE Damage Framework 实现即时命中反馈。',
					},
				],
			},
			{
				title: 'Health And Smoke Feedback',
				titleCn: 'Health Component 与冒烟反馈',
				label: 'Damage Events',
				labelCn: '伤害事件',
				videoFile: 'assets/projects/tank-combat-system/videos/health-vfx.mp4',
				description:
					'Shows health-driven feedback: after taking damage, the tank enters a damaged state and smoke VFX is triggered by health change events.',
				descriptionCn:
					'展示生命值驱动的受损反馈：坦克受击后进入受损状态，并通过生命值变化事件触发冒烟 VFX。',
				points: [
					{
						en: 'UHealthComponent listens to OnTakeAnyDamage, clamps armor-reduced damage, and broadcasts health changes.',
						cn: 'UHealthComponent 监听 OnTakeAnyDamage，计算护甲减伤后的实际伤害，并广播生命值变化。',
					},
					{
						en: 'VFX is triggered through events, so damage logic does not need to directly depend on a specific UI or effect object.',
						cn: 'VFX 通过事件触发，因此伤害逻辑不需要直接依赖某个具体 UI 或特效对象。',
					},
				],
			},
			{
				title: 'Damaged Combat State',
				titleCn: '受损状态下的交战',
				label: 'State Feedback',
				labelCn: '状态反馈',
				videoFile: 'assets/projects/tank-combat-system/videos/damaged-combat.mp4',
				description:
					'Shows a moving combat scenario where the player tank is already damaged, making the health feedback readable during normal gameplay rather than only in a static test.',
				descriptionCn:
					'展示己方坦克在受损冒烟状态下继续移动交战，使 Health Component 的反馈不只停留在静态测试，而是能融入实际战斗过程。',
				points: [
					{
						en: 'This clip complements the health VFX test by showing the same system under moving combat conditions.',
						cn: '这段补充了冒烟测试，展示同一套 Health Component 反馈在移动交战中的表现。',
					},
					{
						en: 'It helps non-technical viewers understand why health events matter in a game scene.',
						cn: '它能帮助非技术观众理解生命值事件为什么会影响游戏体验。',
					},
				],
			},
			{
				title: 'Orbital Strike',
				titleCn: 'Orbital Strike',
				label: 'Skill FSM',
				labelCn: '技能 FSM',
				videoFile: 'assets/projects/tank-combat-system/videos/orbital-strike.mp4',
				description:
					'Demonstrates the enemy Orbital Strike skill: target tracking, lock warning, strike drop, radial damage, and Niagara impact feedback.',
				descriptionCn:
					'展示敌方 Orbital Strike 技能：目标追踪、锁定预警、投放打击、范围伤害和 Niagara 爆炸反馈。',
				points: [
					{
						en: 'The skill is implemented with Idle, Tracking, Locked, and Dropping states to keep timing and visual feedback predictable.',
						cn: '技能使用 Idle、Tracking、Locked、Dropping 状态组织流程，让时序和视觉反馈更清晰。',
					},
					{
						en: 'Runtime decal parameters and Niagara variables are updated from C++ to connect gameplay timing with visual warning cues.',
						cn: 'C++ 在运行时更新 Decal 参数和 Niagara 变量，把玩法时序和视觉预警连接起来。',
					},
				],
			},
		],
	},
	{
		id: '03',
		slug: 'advanced-path-tracing-renderer',
		title: 'Advanced Path Tracing Renderer',
		titleCn: '高级路径追踪渲染器',
		subtitle: 'Physically Based Materials, Global Illumination & Rendering Optimization',
		subtitleCn: '基于物理材质、全局光照与渲染加速',
		type: 'Personal Project',
		typeCn: '个人项目',
		role: 'Rendering Programmer',
		roleCn: '渲染程序',
		image: 'assets/projects/advanced-path-tracing-renderer/material-gallery-cover.png',
		previewGif: '',
		previewVideo: '',
		videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/material-gallery-env-on.mp4',
		videoUrl: '',
		visual: 'renderer',
		summary:
			'A C++ offline renderer focused on path tracing and light transport, with physically based BSDFs, MIS, environment map sampling, Binned SAH BVH, tile-based multithreading, and Intel OIDN denoising.',
		summaryCn:
			'使用 C++ 实现离线路径追踪渲染器，覆盖基于物理的 BSDF 材质、MIS、Environment Map Sampling、Binned SAH BVH、Tile-based 多线程和 Intel OIDN 降噪。',
		tags: ['C++', 'Path Tracing', 'BSDF', 'MIS', 'Environment Map', 'Binned SAH BVH', 'Intel OIDN'],
		metrics: [
			{
				label: 'Materials',
				labelCn: '材质模型',
				value: 'GGX / Oren-Nayar / Plastic',
				valueCn: 'GGX / Oren-Nayar / Plastic',
			},
			{
				label: 'Light Transport',
				labelCn: '光线传输',
				value: 'Path Tracing / Light Tracing / IR',
				valueCn: 'Path Tracing / Light Tracing / IR',
			},
			{ label: 'Optimization', labelCn: '渲染加速', value: 'BVH / Threads / OIDN', valueCn: 'BVH / Threads / OIDN' },
		],
		highlights: [
			{
				en: 'Implemented multiple BSDF models including GGX conductor, microfacet dielectric, glass, Oren-Nayar diffuse, and Plastic materials.',
				cn: '实现 GGX conductor、microfacet dielectric、glass、Oren-Nayar diffuse 和 Plastic 等 BSDF 材质模型。',
			},
			{
				en: 'Built path tracing with direct lighting, Russian Roulette path termination, MIS weights, and explicit handling for light hits and environment lighting.',
				cn: '实现 Path Tracing 主流程，包括直接光照、Russian Roulette 路径终止、MIS 权重，以及命中光源和环境光时的能量处理。',
			},
			{
				en: 'Extended the renderer with Light Tracing and Instant Radiosity, storing VPLs and evaluating visible VPL contribution during the camera pass.',
				cn: '扩展 Light Tracing 和 Instant Radiosity，在光线路径上生成 VPL，并在相机渲染阶段累加可见 VPL 的间接光贡献。',
			},
			{
				en: 'Reduced render noise and waiting time with environment map importance sampling, Binned SAH BVH traversal, tile-based multithreading, and Intel OIDN.',
				cn: '通过 Environment Map importance sampling、Binned SAH BVH、Tile-based 多线程和 Intel OIDN，降低噪声并缩短等待时间。',
			},
		],
		comparisonClips: [
			{
				title: 'MIS Comparison',
				titleCn: 'MIS 采样对比',
				label: 'Variance Reduction',
				labelCn: '降噪采样',
				description:
					'Cornell Box is used to compare ordinary path tracing against MIS. The comparison makes reflective highlights and indirect light convergence easier to explain visually.',
				descriptionCn:
					'使用 Cornell Box 对比普通 Path Tracing 与 MIS。这个对比能直观看出采样策略对高光、间接光收敛和噪声分布的影响。',
				options: [
					{
						label: 'Without MIS',
						labelCn: '未使用 MIS',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/cornellbox-mis-off.mp4',
						description: 'Baseline path tracing without multiple importance sampling.',
						descriptionCn: '普通 Path Tracing 结果，没有使用 Multiple Importance Sampling。',
					},
					{
						label: 'With MIS',
						labelCn: '使用 MIS',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/cornellbox-mis-on.mp4',
						description: 'MIS balances BSDF sampling and light sampling to reduce visible variance.',
						descriptionCn: 'MIS 在 BSDF sampling 与 light sampling 之间计算权重，用于降低可见噪声。',
					},
				],
				points: [
					{
						en: 'The implementation converts area-light probability to solid-angle probability before applying balance-heuristic weights.',
						cn: '实现时将 Area Light 的面积概率转换到 Solid Angle 概率域，再用 balance heuristic 计算权重。',
					},
					{
						en: 'The renderer also handles paths that randomly hit emissive surfaces or the environment map after a BSDF sample.',
						cn: '当 BSDF sample 后随机命中发光面或环境光时，渲染器会继续用上一跳的 PDF 计算贡献权重。',
					},
				],
			},
			{
				title: 'Intel OIDN Denoising',
				titleCn: 'Intel OIDN 降噪',
				label: 'AI Denoise',
				labelCn: 'AI 降噪',
				description:
					'The material ball scene compares the raw noisy render with the OIDN filtered result, using color, albedo, and normal buffers as denoising inputs.',
				descriptionCn:
					'材质球场景对比原始噪声画面与 OIDN 过滤后的结果。降噪输入包括 color、albedo 和 normal buffer。',
				options: [
					{
						label: 'Raw Render',
						labelCn: '原始渲染',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/materialball-oidn-off.mp4',
						description: 'Low-sample render before denoising.',
						descriptionCn: '低采样下未降噪的原始结果。',
					},
					{
						label: 'OIDN Result',
						labelCn: 'OIDN 结果',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/materialball-oidn-on.mp4',
						description: 'AI denoised result using auxiliary render buffers.',
						descriptionCn: '使用辅助渲染缓冲后的 AI 降噪结果。',
					},
				],
				points: [
					{
						en: 'The render loop writes albedo and normal buffers alongside color so the denoiser has scene-structure guidance.',
						cn: '渲染循环在 color 外同步写入 albedo 和 normal buffer，让降噪器获得场景结构信息。',
					},
					{
						en: 'This is useful for portfolio viewing because a clean preview can be produced from fewer samples.',
						cn: '这对作品集展示很实用：较少采样也能得到更容易观察的干净结果。',
					},
				],
			},
			{
				title: 'Environment Lighting',
				titleCn: 'Environment Map 光照',
				label: 'Image-Based Lighting',
				labelCn: '环境光照',
				description:
					'The material gallery shows how environment map lighting changes reflections and material readability across several BSDF types.',
				descriptionCn:
					'材质球组展示 Environment Map 对反射、材质层次和整体可读性的影响，适合用来说明材质模型和环境光采样的关系。',
				options: [
					{
						label: 'No Environment',
						labelCn: '无环境光',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/material-gallery-env-off.mp4',
						description: 'Material gallery without environment lighting.',
						descriptionCn: '没有 Environment Map 光照的材质球组。',
					},
					{
						label: 'Environment On',
						labelCn: '启用环境光',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/material-gallery-env-on.mp4',
						description: 'Material gallery lit by an environment map.',
						descriptionCn: '使用 Environment Map 光照后的材质球组。',
					},
				],
				points: [
					{
						en: 'The environment map uses luminance-weighted tabulated distributions for sampling and PDF evaluation.',
						cn: 'Environment Map 使用基于亮度的离散分布表进行采样，并提供对应 PDF 计算。',
					},
					{
						en: 'This clip is used as the homepage preview because it communicates materials and lighting faster than a technical Cornell Box comparison.',
						cn: '首页使用这段作为预览，因为材质球和环境光比 Cornell Box 更容易被非技术观看者快速理解。',
					},
				],
			},
		],
	},
	{
		id: '04',
		slug: 'dx12-renderer-soft-rasterizer',
		title: 'DirectX 12 Graphics & Software Rasterizer',
		titleCn: 'DirectX 12 图形渲染与软件光栅器',
		subtitle: 'Interactive Graphics, GPU Features & CPU Rasterizer Optimization',
		subtitleCn: '交互式图形、GPU 特性与 CPU 光栅器优化',
		type: 'Personal Project',
		typeCn: '个人项目',
		role: 'Engine / Graphics Programmer',
		roleCn: '引擎与图形程序',
    image: 'assets/projects/dx12-renderer-soft-rasterizer/cover.png',
		previewGif: '',
		previewVideo: 'assets/projects/dx12-renderer-soft-rasterizer/videos/instancing.mp4',
		videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/attack.mp4',
		videoUrl: '',
		visual: 'dx12',
		summary:
			'A C++ DirectX 12 third-person graphics project paired with a CPU software rasterizer study, covering animation, custom shaders, GPU instancing, and data-oriented performance optimization.',
		summaryCn:
			'使用 C++ 与 DirectX 12 实现可交互的第三人称图形程序，并完成 CPU 软件光栅器优化实验，涵盖骨骼动画、AABB 碰撞、Normal Mapping、Parallax Occlusion Mapping、GPU Instancing、Vertex Shader Animation，以及 SoA、SSE / AVX2、Tile Binning 和多线程渲染。',
		tags: ['C++', 'DirectX 12', 'HLSL', 'GPU Instancing', 'Vertex Shader Animation', 'SoA', 'SSE / AVX2', 'Tile Binning'],
		metrics: [
			{
				label: 'Graphics Pipeline',
				labelCn: '图形管线',
				value: 'PSO / Root Signature / SRV',
				valueCn: 'PSO / Root Signature / SRV',
			},
			{
				label: 'Realtime Features',
				labelCn: '实时特性',
				value: 'Animation / Instancing / POM',
				valueCn: 'Animation / Instancing / POM',
			},
			{ label: 'Rasterizer', labelCn: '光栅器优化', value: 'SoA / AVX2 / Tiles', valueCn: 'SoA / AVX2 / Tiles' },
		],
		highlights: [
			{
				en: 'Built a DirectX 12 rendering pipeline with PSO, Root Signature, Descriptor Heap, Shader Reflection, and a ring buffer for frequently updated constant data.',
				cn: '搭建 DirectX 12 渲染管线，管理 PSO、Root Signature、Descriptor Heap 和 Shader Reflection，并使用 Ring Buffer 更新高频变化的 Constant Buffer 数据。',
			},
			{
				en: 'Implemented a third-person camera, skeletal animation playback, AABB collision checks, and input-driven action states for attack and crouch interactions.',
				cn: '实现第三人称相机、骨骼动画播放、AABB 碰撞检测和输入驱动的动作状态，支持攻击与下蹲等交互。',
			},
			{
				en: 'Added Normal Mapping, Parallax Occlusion Mapping, GPU Instancing, alpha-tested materials, and time-driven Vertex Shader Animation.',
				cn: '加入 Normal Mapping、Parallax Occlusion Mapping、GPU Instancing、Alpha Test 材质和基于时间驱动的 Vertex Shader Animation。',
			},
			{
				en: 'Optimized the CPU rasterizer with SoA storage, SSE / AVX2 math, triangle-to-tile binning, and a Thread Pool for parallel raster work.',
				cn: '使用 SoA 数据布局、SSE / AVX2 数学运算、Triangle-to-Tile Binning 和 Thread Pool 并行化光栅阶段，减少重复计算和调度开销。',
			},
		],
		detailSections: [
			{
				id: 'directx12',
				eyebrow: 'WORKSTREAM 01',
				eyebrowCn: '子项目 01',
				title: 'DirectX 12 Interactive Graphics',
				titleCn: 'DirectX 12 交互式图形程序',
				description: 'A small third-person graphics program focused on input, animation, materials, and GPU-driven rendering features.',
				descriptionCn: '以第三人称交互为载体，集中展示角色控制、骨骼动画、材质表现和 GPU 驱动的实时渲染特性。',
			},
			{
				id: 'rasterizer',
				eyebrow: 'WORKSTREAM 02',
				eyebrowCn: '子项目 02',
				title: 'CPU Software Rasterizer Optimization',
				titleCn: 'CPU 软件光栅器优化',
				description: 'A separate optimization study that compares data layout, SIMD math, triangle binning, and multithreaded raster work.',
				descriptionCn: '独立的性能优化实验，围绕数据布局、SIMD 数学运算、三角形分桶和多线程光栅任务展开。',
			},
		],
		mediaClips: [
			{
				sectionId: 'directx12',
				title: 'Character Attack',
				titleCn: '角色攻击动作',
				label: 'Animation State',
				labelCn: '动画状态',
				videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/attack.mp4',
				description: 'Shows the player character entering an attack action through input-driven animation state changes.',
				descriptionCn: '展示角色通过输入切换到攻击动作，说明动画状态与玩家控制之间的连接。',
				points: [
					{ en: 'The action state is timed separately from the locomotion state so the animation can return to idle or movement cleanly.', cn: '攻击动作使用独立的计时状态管理，结束后可以自然回到待机或移动状态。' },
					{ en: 'AABB collision checks support interaction between the player and nearby NPCs.', cn: 'AABB 碰撞检测用于支持角色与附近 NPC 的交互判断。' },
				],
			},
			{
				sectionId: 'directx12',
				title: 'Crouch Animation',
				titleCn: '下蹲与角色控制',
				label: 'Character Control',
				labelCn: '角色控制',
				videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/crouch.mp4',
				description: 'Demonstrates a crouch action driven by character input and skeletal animation playback.',
				descriptionCn: '展示输入驱动的下蹲动作，以及骨骼动画在实时角色控制中的播放。',
				points: [
					{ en: 'AnimationInstance interpolates bone transforms between keyframes for continuous motion.', cn: 'AnimationInstance 在关键帧之间插值骨骼变换，生成连续动作。' },
					{ en: 'The third-person camera keeps the controlled character readable while the pose changes.', cn: '第三人称相机在姿态变化时保持角色主体清晰可见。' },
				],
			},
			{
				sectionId: 'directx12',
				title: 'GPU Instancing',
				titleCn: 'GPU Instancing',
				label: 'Draw Efficiency',
				labelCn: '绘制效率',
				videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/instancing.mp4',
				description: 'Shows many repeated objects rendered through one indexed-instanced draw call.',
				descriptionCn: '展示通过一次 Indexed Instanced Draw Call 渲染多个重复物体。',
				points: [
					{ en: 'Per-instance world matrices are supplied through a second vertex buffer.', cn: '每个实例的 World Matrix 通过第二个 Vertex Buffer 提供。' },
					{ en: 'DrawIndexedInstanced reduces repeated CPU submission work compared with issuing one draw call per object.', cn: '相比每个物体单独提交 Draw Call，DrawIndexedInstanced 可以减少 CPU 端的重复提交工作。' },
				],
			},
			{
				sectionId: 'directx12',
				title: 'Vertex Shader Animation',
				titleCn: 'Vertex Shader Animation',
				label: 'GPU Animation',
				labelCn: 'GPU 动画',
				videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/vertex-shader-animation.mp4',
				description: 'Uses time-driven coordinate offsets in the Vertex Shader to create continuous surface motion.',
				descriptionCn: '在 Vertex Shader 中使用时间驱动的坐标偏移，生成连续的表面动画。',
				points: [
					{ en: 'The shader receives per-frame time data through a constant buffer.', cn: 'Shader 通过 Constant Buffer 接收每帧更新的时间数据。' },
					{ en: 'The offset is calculated on the GPU, avoiding per-frame mesh edits on the CPU.', cn: '位移计算在 GPU 端完成，避免 CPU 每帧修改网格顶点。' },
				],
			},
		],
		comparisonClips: [
			{
				sectionId: 'rasterizer',
				title: 'Software Rasterizer Workloads',
				titleCn: '软件光栅器场景演示',
				label: 'Optimization Evidence',
				labelCn: '优化流程',
				description: 'Scene 1 and Scene 2 show the optimized software rasterizer under different workloads. The clips are not visual before-and-after comparisons; the performance difference is measured through frame time and profiler output.',
				descriptionCn: 'Scene 1 和 Scene 2 展示优化后的 CPU 软件光栅器在不同场景下的运行结果。它们不是画面前后对比，优化效果主要通过帧时间和 Profiler 数据衡量。',
				options: [
					{
						label: 'Scene 1',
						labelCn: '场景 1',
						videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/rasterizer-scene-1.mp4',
						description: 'A rasterizer workload used to inspect the optimized drawing path.',
						descriptionCn: '用于观察优化后光栅绘制流程的场景。',
					},
					{
						label: 'Scene 2',
						labelCn: '场景 2',
						videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/rasterizer-scene-2.mp4',
						description: 'A second workload for checking how the optimized pipeline behaves with a different scene.',
						descriptionCn: '用于观察优化管线在另一种场景负载下的运行情况。',
					},
				],
				points: [
					{ en: 'SoA separates positions, normals, and colors into contiguous arrays so SIMD batches can process eight values at a time.', cn: 'SoA 将位置、法线和颜色拆成连续数组，便于 SIMD 一次处理一组数据。' },
					{ en: 'Triangle bounding boxes are binned into screen regions before the Thread Pool processes raster work in parallel.', cn: '先根据三角形包围盒将数据分配到屏幕区域，再由 Thread Pool 并行处理光栅任务。' },
					{ en: 'The report found that algorithm and data-layout choices matter more than simply adding more threads.', cn: '报告中的实验表明，算法和数据布局的选择比单纯增加线程数量更关键。' },
				],
			},
		],
	},
];
