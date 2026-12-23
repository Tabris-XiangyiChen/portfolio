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
	siteTitle: 'Archive 01',
	role: 'Game Engineering Portfolio',
	roleCn: '游戏工程作品集',
	headline: 'UE5 C++ gameplay systems, engine programming, and rendering.',
	headlineCn: 'UE5 C++ 玩法系统、游戏引擎与渲染开发',
	intro:
		'I am a game engineering graduate. My projects include playable fishing and tank combat systems in Unreal Engine, a GPU ocean simulation, and C++ rendering projects.',
	introCn:
		'我是一名游戏工程硕士，做过 UE5 C++ 钓鱼玩法和坦克战斗系统，也实现过 GPU 海面模拟、实时图形管线和 CPU 渲染器。',
	github: 'https://github.com/Tabris-XiangyiChen',
	resumeUrl: 'assets/documents/XiangyiChen_GameEngine_EngineFocus_zh.pdf',
};

export const educationExperience: EducationItem[] = [
	{
		school: 'University of Warwick',
		schoolCn: '华威大学',
		degree: 'Games Engineering, MSc',
		degreeCn: 'Games Engineering, MSc',
		period: '2025.09 - 2027.01',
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
		en: 'Gameplay, rendering, and graphics systems',
		cn: '游戏玩法、渲染与图形系统',
	},
	selectedProjectsBody: {
		en: 'Playable fishing and combat systems, interactive DirectX 12 graphics, and CPU rendering projects.',
		cn: '从可玩的钓鱼和战斗系统，到 DirectX 12 交互式图形程序和 CPU 渲染器。',
	},
	techStack: { en: 'Tech Stack', cn: '技能栈' },
	techTitle: { en: 'Focused technical strengths', cn: '核心技术方向' },
	about: { en: 'About', cn: '关于我' },
	aboutTitle: {
		en: 'Game systems and rendering',
		cn: '游戏系统与渲染开发',
	},
	aboutBody: {
		en: 'On the gameplay side, I have built data-driven fishing and weapon systems and used events to connect gameplay state with player feedback. My rendering work covers RDG compute passes, DirectX 12 pipelines, and CPU rendering optimization.',
		cn: '玩法开发方面，我用数据配置鱼类和武器参数，通过事件把玩法状态与界面、特效反馈串起来。渲染方面，我做过 RDG 计算管线、DirectX 12 图形管线和 CPU 渲染优化。',
	},
	contactTitle: {
		en: 'Open to engine, rendering, and UE5 C++ gameplay roles',
		cn: '求职方向：游戏引擎、渲染与 UE5 C++ 客户端开发',
	},
	backHome: { en: 'Back Home', cn: '返回首页' },
	allProjects: { en: 'All Projects', cn: '全部项目' },
	myRole: { en: 'My Role', cn: '我的职责' },
	keyMetrics: { en: 'Key Metrics', cn: '关键信息' },
	technicalHighlights: { en: 'Technical Highlights', cn: '技术亮点' },
	demonstrates: { en: 'Implementation Highlights', cn: '实现重点' },
	mediaBreakdown: { en: 'Project Media', cn: '项目演示' },
	mediaBreakdownBody: {
		en: 'Gameplay flows and rendering results are shown through focused video clips and effect comparisons.',
		cn: '通过独立视频与效果对比展示玩法流程和渲染结果。',
	},
	continue: { en: 'Continue', cn: '继续浏览' },
	otherProjects: { en: 'Other Projects', cn: '其他项目' },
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
		value: 'Engine · Rendering · UE5 Gameplay',
		valueCn: '引擎 · 渲染 · UE5 客户端',
	},
	{
		label: 'Rendering Focus',
		labelCn: '渲染重点',
		value: 'GPU Pipelines · CPU Rendering',
		valueCn: 'GPU 管线 · CPU 渲染',
	},
];

export const skillGroups = [
	{
		title: 'Development Skills',
		titleCn: '开发技能',
		code: 'CORE.SKILLS',
		items: [
			{ en: 'C++', cn: 'C++' },
			{ en: 'HLSL', cn: 'HLSL' },
			{ en: 'Python', cn: 'Python' },
			{ en: 'Visual Studio', cn: 'Visual Studio' },
			{ en: 'Git / GitHub', cn: 'Git / GitHub' },
			{ en: 'RenderDoc / PIX', cn: 'RenderDoc / PIX' },
			{ en: 'Codex', cn: 'Codex' },
		],
	},
	{
		title: 'Engine & Real-time Rendering',
		titleCn: '引擎与实时渲染',
		code: 'ENGINE.REALTIME',
		items: [
			{ en: 'Unreal Engine 5', cn: 'Unreal Engine 5' },
			{ en: 'DirectX 12', cn: 'DirectX 12' },
			{ en: 'RDG', cn: 'RDG' },
			{ en: 'Compute Shader', cn: 'Compute Shader' },
			{ en: 'GPU Instancing', cn: 'GPU Instancing' },
			{ en: 'FFT Ocean', cn: 'FFT Ocean' },
		],
	},
	{
		title: 'UE5 Gameplay Programming',
		titleCn: 'UE5 客户端与玩法开发',
		code: 'GAMEPLAY.UE5',
		items: [
			{ en: 'DataAsset / DataTable', cn: 'DataAsset / DataTable' },
			{ en: 'State Machines', cn: '状态机' },
			{ en: 'Delegates', cn: '委托与事件' },
			{ en: 'UMG', cn: 'UMG' },
			{ en: 'Niagara', cn: 'Niagara' },
		],
	},
	{
		title: 'Offline Rendering & Light Transport',
		titleCn: '离线渲染与光线传输',
		code: 'RENDER.OFFLINE',
		items: [
			{ en: 'Path Tracing', cn: '路径追踪' },
			{ en: 'Light Tracing', cn: '光线追踪' },
			{ en: 'BSDF', cn: 'BSDF' },
			{ en: 'MIS', cn: 'MIS' },
			{ en: 'Environment Map Sampling', cn: '环境贴图采样' },
			{ en: 'Binned SAH BVH', cn: 'Binned SAH BVH' },
		],
	},
];

export const projects: PortfolioProject[] = [
	{
		id: '01',
		slug: 'fishing-master',
		title: 'Fishing Master',
		titleCn: 'Fishing Master',
		subtitle: 'Interactive Fishing Gameplay & GPU FFT Ocean',
		subtitleCn: '可交互钓鱼玩法与 GPU FFT Ocean',
		type: 'Personal Project',
		typeCn: '个人项目',
		role: 'Gameplay and Rendering Programmer',
		roleCn: '玩法与渲染程序',
		image: 'assets/projects/fishing-master/cover.png',
		previewGif: 'assets/projects/fishing-master/preview.gif',
		previewVideo: 'assets/projects/fishing-master/videos/home-loop.mp4',
		videoFile: 'assets/projects/fishing-master/videos/fishing-demo.mp4',
		videoUrl: '',
		visual: 'ocean',
		summary:
			'A UE5 C++ fishing game where players steer toward fish schools and time their catches to complete quests. Fish data configures QTE timing, and catches update the HUD. I built the GPU ocean using JONSWAP spectra and RDG compute passes for Butterfly IFFT, with outputs for water shading and boat buoyancy.',
		summaryCn:
			'用 UE5 C++ 实现船只驾驶、投竿收线和 QTE 捕获，鱼类数据决定判定窗口，捕获结果联动任务与 HUD。GPU 海面管线基于 JONSWAP 频谱，通过 RDG Compute Pass 执行 Butterfly IFFT，驱动海面着色与船体浮力。',
		tags: ['UE5', 'C++', 'HLSL', 'RDG', 'Compute Shader', 'FFT Ocean', 'Single Layer Water'],
		metrics: [
			{ label: 'Ocean', labelCn: '海面模拟', value: 'JONSWAP', valueCn: 'JONSWAP' },
			{
				label: 'Pipeline',
				labelCn: '渲染流程',
				value: 'Compute Shader',
				valueCn: 'Compute Shader',
			},
			{ label: 'Gameplay', labelCn: '玩法系统', value: 'Fishing / Quests / HUD', valueCn: '钓鱼 / 任务 / 界面反馈' },
		],
		highlights: [
			{
				en: 'Implemented rod states for casting and reeling. DataTable and DataAsset hold fish parameters, QTE windows, and quest objectives. Catch results update quest progress and the HUD.',
				cn: '实现投竿与收线状态，用 DataTable 和 DataAsset 管理鱼类参数、QTE 判定窗口和任务目标，并将捕获结果同步到任务进度与 HUD。',
			},
			{
				en: 'Initialized four ocean cascades with JONSWAP spectra, using separate patch lengths, amplitudes, wind offsets, and time scales to cover different wave frequencies.',
				cn: '基于 JONSWAP 频谱初始化 4 组 Ocean Cascade，通过不同 Patch Length、Amplitude、风向偏移和 Time Scale 覆盖不同尺度的波浪频率。',
			},
			{
				en: 'Used RDG compute passes for time-spectrum evolution, Butterfly IFFT in horizontal and vertical stages, and a final assembly pass for spatial outputs.',
				cn: '使用 RDG Compute Pass 完成时间频谱演化、水平与垂直阶段的 Butterfly IFFT，并通过 Assemble Pass 生成空间域结果。',
			},
			{
				en: 'Generated Displacement and Normal LUT arrays from the assembled FFT data, then consumed them in Clipmap Mesh and Single Layer Water shading for continuous near/far detail.',
				cn: '将 FFT 结果组装为 Displacement / Normal LUT Array，供 Clipmap Mesh 和 Single Layer Water 着色使用，维持近远尺度的海面细节。',
			},
			{
				en: 'Sampled water height at four points to drive boat buoyancy, pitch, and roll as the player steers across waves.',
				cn: '通过四点水面高度采样驱动船体浮力、俯仰和横滚，让驾驶中的船体随波浪起伏。',
			},
		],
		mediaClips: [
			{
				title: 'Fishing Loop',
				titleCn: '钓鱼玩法循环',
				label: 'Fishing and Quests',
				labelCn: '钓鱼与任务',
				videoFile: 'assets/projects/fishing-master/videos/fishing-demo.mp4',
					description:
						'The player steers toward a fish school, casts the rod, and times inputs during reeling. Successful catches advance the quest and update the HUD.',
					descriptionCn:
						'玩家驾驶船只靠近鱼群，投竿后在收线阶段按时操作。捕获成功后，任务进度和 HUD 会随之更新。',
				points: [
					{
						en: 'Fish data defines the QTE timing window, allowing different species to require different input timing.',
						cn: 'QTE 判定窗口由鱼类数据配置，不同鱼种可以使用不同的操作时机。',
					},
					{
						en: 'The rod tracks the current interaction state. The catch result feeds into quest progress and the HUD.',
						cn: '鱼竿记录当前交互状态，捕获结果随后用于更新任务进度和 HUD。',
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
						'Consecutive perfect catches lead to a limited-time Fever Mode with a faster catch tempo.',
					descriptionCn:
						'连续达成 Perfect 捕获可触发限时 Fever Mode，加快捕获节奏。',
				points: [
					{
						en: 'Perfect catches build progress toward Fever Mode and reward precise timing during the fishing loop.',
						cn: 'Perfect 捕获会累计奖励进度，让精准操作带来阶段性收益。',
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
						'Players can collect fish faster by using a bomb, at the cost of consuming the current fish school.',
					descriptionCn:
						'玩家可以使用炸弹快速收集鱼获，代价是消耗当前鱼群。',
				points: [
					{
						en: 'Bomb logic is connected with swarm state, floating fish visuals, collection, VFX, and sound feedback.',
						cn: '炸弹逻辑连接鱼群状态、漂浮鱼表现、收集逻辑、特效和音效反馈。',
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
						'Shows the runtime link between the GPU FFT ocean outputs, water shading, and boat motion across the open scene.',
					descriptionCn:
						'展示 GPU FFT Ocean 输出、水面 Shader 与船体运动之间的运行时联动。',
				points: [
					{
						en: 'RDG compute passes produce Displacement and Normal LUT arrays consumed by Clipmap Mesh and Single Layer Water.',
						cn: 'RDG Compute Pass 生成位移与法线纹理数组，供 Clipmap Mesh 和 Single Layer Water 使用。',
					},
					{
						en: 'Four-point water-height sampling maps the GPU ocean result to boat buoyancy and pose feedback.',
						cn: '四点水面高度采样将 GPU 海面结果映射到船体浮力与姿态反馈。',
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
			'In this UE5 tank combat team project, I built a data-driven weapon module for projectile and hitscan fire. Health events drive Niagara damage effects, and a finite state machine coordinates Orbital Strike from target lock to impact.',
		summaryCn:
			'在 UE5 坦克对战团队项目中，我负责支持弹体与即时射线命中（Hitscan）的数据驱动武器模块，用生命值事件触发 Niagara 受损特效，并用状态机控制轨道打击的锁定和命中流程。',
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
				en: 'Separated weapon data from firing logic with UPrimaryDataAsset and UWeaponManagerComponent. Player and AI units can reuse the module for projectile and hitscan weapons.',
				cn: '用 UPrimaryDataAsset 和 UWeaponManagerComponent 分离武器配置与开火逻辑，让玩家和 AI 复用弹体与射线武器的实现。',
			},
			{
				en: 'Built a reusable Health Component on the Unreal Damage Framework. Multicast delegates broadcast health changes to the Niagara smoke feedback.',
				cn: '基于 UE Damage Framework 实现可复用的生命值组件，通过多播委托广播生命值变化，触发 Niagara 冒烟反馈。',
			},
			{
				en: 'Used a finite state machine to coordinate Orbital Strike target tracking, ground warnings, radial damage, and Niagara impact effects.',
				cn: '用状态机组织轨道打击的目标追踪与锁定，将地面预警、范围伤害和 Niagara 命中特效接入同一流程。',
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
						en: 'The combat sequence combines tank movement, weapon firing, projectile feedback, enemy engagement, and VFX in one playable scene.',
						cn: '同一战斗场景中联动坦克移动、武器开火、弹道反馈、敌人交战和战斗 VFX。',
					},
					{
						en: 'The demonstrated systems correspond to my team-project contribution: weapon, health, and combat VFX integration.',
						cn: '演示内容对应我在团队项目中负责的武器、Health 和战斗 VFX 接入部分。',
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
						'The damaged tank keeps moving and firing while smoke signals its condition during combat.',
				descriptionCn:
						'己方坦克受损后仍可移动和开火，持续的烟雾让玩家在交战中也能看出车辆状态。',
				points: [
					{
						en: 'The smoke effect is driven by the health state and remains visible while the tank moves and fires.',
						cn: '烟雾由生命值状态驱动，在移动和开火期间持续显示。',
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
			'使用 C++ 实现离线路径追踪渲染器，覆盖基于物理的 BSDF 材质、MIS、环境贴图采样、Binned SAH BVH、分块多线程和 Intel OIDN 降噪。',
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
				cn: '实现 GGX 导体、Microfacet Dielectric、Glass、Oren-Nayar 漫反射和 Plastic 等 BSDF 材质模型。',
			},
			{
				en: 'Built path tracing with direct lighting, Russian Roulette path termination, MIS weights, and explicit handling for light hits and environment lighting.',
				cn: '实现 Path Tracing 主流程，包括直接光照、俄罗斯轮盘赌（Russian Roulette）路径终止、MIS 权重，以及命中光源和环境光时的能量处理。',
			},
			{
				en: 'Extended the renderer with Light Tracing and Instant Radiosity, storing VPLs and evaluating visible VPL contribution during the camera pass.',
				cn: '扩展 Light Tracing 和 Instant Radiosity，在光线路径上生成 VPL，并在相机渲染阶段累加可见 VPL 的间接光贡献。',
			},
			{
				en: 'Reduced render noise and waiting time with environment map importance sampling, Binned SAH BVH traversal, tile-based multithreading, and Intel OIDN.',
				cn: '通过环境贴图重要性采样、Binned SAH BVH、分块多线程和 Intel OIDN，降低噪声并缩短等待时间。',
			},
		],
		comparisonClips: [
			{
				title: 'MIS Comparison',
				titleCn: 'MIS 采样对比',
				label: 'Variance Reduction',
				labelCn: '降噪采样',
					description:
						'Cornell Box compares ordinary path tracing with MIS, revealing differences in highlight sampling, indirect-light convergence, and noise.',
					descriptionCn:
						'使用 Cornell Box 对比普通 Path Tracing 与 MIS，观察采样策略对高光、间接光收敛和噪声分布的影响。',
				options: [
					{
						label: 'Without MIS',
						labelCn: '未使用 MIS',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/cornellbox-mis-off.mp4',
						description: 'Baseline path tracing without multiple importance sampling.',
						descriptionCn: '普通 Path Tracing 结果，没有使用多重重要性采样。',
					},
					{
						label: 'With MIS',
						labelCn: '使用 MIS',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/cornellbox-mis-on.mp4',
						description: 'MIS balances BSDF sampling and light sampling to reduce visible variance.',
						descriptionCn: 'MIS 在 BSDF 采样与光源采样之间计算权重，用于降低可见噪声。',
					},
				],
				points: [
					{
						en: 'The implementation converts area-light probability to solid-angle probability before applying balance-heuristic weights.',
						cn: '实现时将面光源的面积概率转换为立体角概率域，再用 balance heuristic 计算权重。',
					},
					{
						en: 'The renderer also handles paths that randomly hit emissive surfaces or the environment map after a BSDF sample.',
						cn: '当 BSDF 采样后随机命中发光面或环境光时，渲染器会继续用上一跳的 PDF 计算贡献权重。',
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
						en: 'The denoised output preserves material boundaries while reducing low-sample noise.',
						cn: '降噪结果在保留材质边界的同时，减少了低采样带来的噪声。',
					},
				],
			},
			{
				title: 'Environment Lighting',
				titleCn: '环境贴图光照',
				label: 'Image-Based Lighting',
				labelCn: '环境光照',
				description:
					'The material gallery shows how environment map lighting changes reflections and material readability across several BSDF types.',
						descriptionCn:
						'材质球组展示环境贴图光照对不同 BSDF 材质的反射与可读性影响。',
				options: [
					{
						label: 'No Environment',
						labelCn: '无环境光',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/material-gallery-env-off.mp4',
						description: 'Material gallery without environment lighting.',
						descriptionCn: '没有环境贴图光照的材质球组。',
					},
					{
						label: 'Environment On',
						labelCn: '启用环境光',
						videoFile: 'assets/projects/advanced-path-tracing-renderer/videos/material-gallery-env-on.mp4',
						description: 'Material gallery lit by an environment map.',
						descriptionCn: '使用环境贴图光照后的材质球组。',
					},
				],
				points: [
					{
						en: 'The environment map uses luminance-weighted tabulated distributions for sampling and PDF evaluation.',
						cn: '环境贴图使用基于亮度的离散分布表进行采样，并提供对应 PDF 计算。',
					},
					{
						en: 'Environment Map lighting changes highlight response and makes differences between BSDF materials more apparent.',
						cn: '环境贴图光照会改变高光响应，使不同 BSDF 材质之间的差异更加明显。',
					},
				],
			},
		],
	},
	{
		id: '04',
		slug: 'dx12-renderer-soft-rasterizer',
		title: 'DirectX 12 Real-time Graphics Pipeline',
		titleCn: 'DirectX 12 实时图形管线',
		subtitle: 'Third-Person Interaction, Real-Time Rendering & CPU Rasterization',
		subtitleCn: '第三人称交互、实时渲染与 CPU 软件光栅',
		type: 'Personal Project',
		typeCn: '个人项目',
		role: 'Graphics and Interaction Programmer',
		roleCn: '图形与交互程序',
    image: 'assets/projects/dx12-renderer-soft-rasterizer/cover.png',
		previewGif: '',
		previewVideo: 'assets/projects/dx12-renderer-soft-rasterizer/videos/instancing.mp4',
		videoFile: 'assets/projects/dx12-renderer-soft-rasterizer/videos/attack.mp4',
		videoUrl: '',
		visual: 'dx12',
		summary:
			'A C++ DirectX 12 third-person graphics program that pairs skeletal animation and AABB collision detection with a rendering pipeline using shader reflection and a constant buffer ring. A separate CPU rasterizer uses SoA, AVX2, and tile-based parallel rasterization.',
		summaryCn:
			'用 C++ 和 DirectX 12 搭建实时图形管线，通过 Shader Reflection 与常量缓冲环管理着色器参数，并支持第三人称控制、骨骼动画和 AABB 碰撞。独立的 CPU 软件光栅器实验采用 SoA、AVX2 和分块并行光栅化。',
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
				description: 'Player input drives the third-person camera and character actions. The DirectX 12 pipeline renders skeletal poses, shaded materials, and instanced scene props.',
				descriptionCn: '玩家输入驱动第三人称相机和角色动作，DirectX 12 管线负责绘制骨骼动画、材质和实例化场景物体。',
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
