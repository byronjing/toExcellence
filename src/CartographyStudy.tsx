import {useState} from "react";
import "./unit-study.css";
import {cartographyMindmaps, type MindmapNode} from "./cartographyMindmapData";

export const CARTOGRAPHY_BANK = "cartography-full-review-2026-12";
type Guide = {title:string; key:string; branches:[string,string[]][]; recall:[string,string][]; check:[string,string,string,number,string]};
const guides:Guide[] = [
  {
    "title": "第一章｜地图与地图学",
    "key": "地图是经过数学变换、科学概括与符号表达的空间信息模型。答定义要把三者写齐。",
    "branches": [
      [
        "地图的本质与特点",
        [
          "数学法则：投影、坐标、比例尺，保证可量测",
          "概括：在有限图面上保留主要信息，形成一览性",
          "符号：以图形和色彩形成直观感知",
          "空间信息载体：表达对象的分布、关系和变化"
        ]
      ],
      [
        "构成与功能",
        [
          "数学要素；地理要素；辅助要素（图名、图例、图廓等）",
          "认知、模拟、载负、传递，四个功能要能说清"
        ]
      ],
      [
        "类别与制作",
        [
          "普通地图均衡表示地理要素；专题地图突出特定主题",
          "实测、编绘、遥感、数字制图；根据数据和用途选法",
          "裴秀制图六体：分率、准望、道里、高下、方邪、迂直"
        ]
      ]
    ],
    "recall": [
      [
        "什么是地图？",
        "用数学法则和符号，经过概括，表达地理事物时空分布及关系的图形模型。"
      ],
      [
        "列举构成地图的三类要素以及四种功能。",
        "数学、地理、辅助；认知、模拟、载负、传递。"
      ],
      [
        "人口密度专题地图与普通地图，表达侧重点有何不同？",
        "专题图突出人口密度，普通图相对均衡展示各地理要素。"
      ]
    ],
    "check": [
      "地图为什么能用于量测？",
      "因为有数学基础",
      "因为颜色丰富",
      0,
      "投影、坐标与比例尺为距离、位置等量测提供基础。"
    ]
  },
  {
    "title": "第二章｜地图投影基本理论",
    "key": "先分清球面坐标、地球模型与变形，再把变形椭圆里的字母当作局部尺度理解。",
    "branches": [
      [
        "地球体与坐标",
        [
          "自然表面→大地水准面（物理表面）→旋转椭球→参考椭球与定位",
          "a为长半轴、b为短半轴，扁率(a−b)/a",
          "天文纬度：铅垂线；大地纬度：椭球法线；地心纬度：地心连线",
          "正高、大地高、正常高分别使用大地水准面、参考椭球、似大地水准面"
        ]
      ],
      [
        "比例尺与地图投影",
        [
          "图上距离/实地对应距离；分母越小，比例尺越大",
          "数字、文字、图解比例尺；主比例尺只在无长度变形的点线成立",
          "投影：球面地理坐标与平面坐标建立函数关系；几何透视或数学解析"
        ]
      ],
      [
        "变形椭圆 ★",
        [
          "单位微分圆投影成椭圆；a≥b为主方向极值长度比，m、n为经纬长度比",
          "长度比μ=ds′/ds；长度变形μ−1；面积比P=ab=mn sinθ",
          "μ²=a²cos²α+b²sin²α；sin(ω/2)=(a−b)/(a+b)",
          "a=b等角；ab=1等积；指定方向尺度1为等距",
          "经纬正交并不必然等角；例如a=2,b=0.5，面积比1却不保角"
        ]
      ],
      [
        "投影分类与球面极坐标",
        [
          "正/横/斜轴；切/割；方位/圆柱/圆锥及条件投影；等角/等积/任意",
          "球面极坐标用新极点天顶距Z和方位角α表达；北极正轴Z=90°−φ"
        ]
      ]
    ],
    "recall": [
      [
        "名词解释：变形椭圆、主方向",
        "变形椭圆是地表微分圆投影所得的图形；球面上一对正交方向投影仍正交，其方向是主方向，尺度为极值。"
      ],
      [
        "若a=1.2、b=0.75，计算面积比和变形。",
        "P=0.9，面积缩小10%；a≠b不保角。"
      ],
      [
        "从椭圆长短半轴推导P=ab，解释为什么等角不等于无变形。",
        "单位圆半径r，投影椭圆半轴ar、br，面积商πar·br/(πr²)=ab；a=b≠1仍有尺度变化。"
      ],
      [
        "默写最大角度变形与任意方向长度比。",
        "sin(ω/2)=(a−b)/(a+b)；μ=√(a²cos²α+b²sin²α)。"
      ]
    ],
    "check": [
      "经纬线投影后仍正交，能否仅据此断定等角？",
      "能",
      "不能",
      1,
      "还必须满足两主方向尺度相等。"
    ]
  },
  {
    "title": "第三章｜常见地图投影",
    "key": "三类通式统一用「画网格→平面弧长/球面弧长→给定条件→积分→定常数」。先用球面，计算角度用弧度。",
    "branches": [
      [
        "方位投影 ★",
        [
          "ρ=f(Z)，δ=α；x=ρcosδ，y=ρsinδ",
          "μ₁=dρ/(R dZ)，μ₂=ρ/(RsinZ)，P=μ₁μ₂",
          "等积ρ=2Rsin(Z/2)；等距ρ=RZ；等角球面ρ=2Rtan(Z/2)",
          "正射ρ=RsinZ；球心ρ=RtanZ；透视统一ρ=LRsinZ/(D+RcosZ)",
          "正轴经线放射，纬线同心圆；经线夹角=经差；极区/近圆形区域"
        ]
      ],
      [
        "圆柱投影 ★",
        [
          "球面：r=Rcosφ，x=f(φ)，y=cλ，c=Rcosφk",
          "m=dx/(R dφ)，n=c/(Rcosφ)，P=mn",
          "墨卡托x=c ln tan(45°+φ/2)，等积x=(R²/c)sinφ，等距x=Rφ；切式c=R",
          "经纬网皆平行直线且正交；同纬差间距高纬放大/缩小/不变分别对应等角/等积/等距",
          "墨卡托等角航线为直线；球心投影大圆为直线"
        ]
      ],
      [
        "圆锥投影 ★",
        [
          "ρ=f(φ)，δ=σλ；顶点原点x=−ρcosδ，y=ρsinδ",
          "m=−dρ/(R dφ)，n=σρ/(Rcosφ)，P=mn",
          "等角ρ=K/[tan(45°+φ/2)]^σ；切等角σ=sinφ₀",
          "等积ρ²=C−(2R²/σ)sinφ；等距ρ=C−Rφ；标准线条件定参数",
          "经线放射直线，纬线同心圆弧；0<σ<1，变形仅随纬度；中纬东西延伸"
        ]
      ],
      [
        "判别与选择",
        [
          "看网形→量经纬线间距、交角、面积比→判轴向和切割",
          "高斯-克吕格：横轴等角切椭圆柱，中央尺度1；UTM横轴等角割，0.9996",
          "常规6°带中央经线：高斯6n−3°，UTM 6n−183°；UTM从180°W起算",
          "伪圆柱纬线平行直线，伪圆锥纬线同心圆弧，多圆锥纬线同轴非同心",
          "依据用途、区域大小/形状/位置、精度和出版条件选投影"
        ]
      ]
    ],
    "recall": [
      [
        "从等积条件推导方位投影半径。",
        "ρdρ=R²sinZ dZ；积分得ρ²/2=−R²cosZ+C；Z=0时ρ=0，C=R²，故ρ=2Rsin(Z/2)。"
      ],
      [
        "推导正轴墨卡托球面公式。",
        "m=n，dx/(R dφ)=c/(Rcosφ)，积分得x=c ln tan(45°+φ/2)，赤道x=0。"
      ],
      [
        "推导等角圆锥投影ρ，说明负号来源。",
        "北半球纬度增加时投影半径减小，m=−dρ/(Rdφ)，令m=n得到−dρ/ρ=σdφ/cosφ，积分得ρ=K/tan^σ(45°+φ/2)。"
      ],
      [
        "用一句话解释为什么高斯与UTM中央线尺度不同。",
        "高斯是切投影，中央经线尺度1；UTM为割投影，中央经线0.9996，降低带内最大变形。"
      ],
      [
        "判断：同心圆弧与放射经线，如何区分方位/圆锥？",
        "量投影夹角与地理经差：相等为正轴方位；若比例固定且小于经差，为普通北半球正轴圆锥。"
      ]
    ],
    "check": [
      "在等积方位投影中，径向长度比为cos(Z/2)，环向长度比应为？",
      "cos(Z/2)",
      "sec(Z/2)",
      1,
      "两方向尺度必须互为倒数，P=1。"
    ]
  },
  {
    "title": "第四章｜地图概括",
    "key": "同一地图越缩小越要概括，以清楚表达本质信息，而不是简单删除。",
    "branches": [
      [
        "概括实质与因素",
        [
          "详细性↔清晰性；地理适应性↔几何精确性",
          "用途与主题、比例尺、区域特点、资料质量、图解限制、制图者"
        ]
      ],
      [
        "数据预处理与量表",
        [
          "定名：类别；顺序：有等级；间距：差值有意义；比率：真实零点",
          "定性/定量、空间/属性/时间；按任务处理和筛选数据"
        ]
      ],
      [
        "概括内容与方法 ★",
        [
          "分类：简化类别和等级；选取：决定留谁；简化：保留形状关键特征；夸张：放大或移位",
          "资格法=阈值，定额法=数量，区域指标法=区域差异",
          "开方根基础式 N₂=N₁√(M₁/M₂)，M为比例尺分母；不附加修正时使用",
          "自动概括涉及结构识别、过程建模与执行，结果仍须检查"
        ]
      ]
    ],
    "recall": [
      [
        "信息选取、简化和夸张有什么区别？",
        "选取决定对象保留；简化减少对象几何细节；夸张强调主特征或让重要对象避免冲突。"
      ],
      [
        "列举影响概括的因素。",
        "主题用途、比例尺、区域地理特征、数据质量、图解限制及制图者。"
      ],
      [
        "1:2万地图有81个对象，改编为1:18万按基本开方根规律估计选取数。",
        "81√(2/18)=27。实际还需考虑重要性及区域差异。"
      ]
    ],
    "check": [
      "缩尺后道路保留但去除细小弯曲，是？",
      "选取",
      "简化",
      1,
      "对象仍保留，只减少几何细节。"
    ]
  },
  {
    "title": "第五章｜地图语言",
    "key": "视觉变量要匹配信息性质；类别和等级的视觉提示不同。",
    "branches": [
      [
        "符号与分类",
        [
          "地图符号有信息传输与思维扩展功能",
          "按依比例、视点、定位关系、抽象程度、空间维度分类",
          "符号空间维度不必等于实际对象维度；缩尺可用点表示面状对象"
        ]
      ],
      [
        "视觉变量与色彩 ★",
        [
          "形状、尺寸、方向、颜色、网纹，以及动态/三维变化",
          "颜色属性：色相、亮度、彩度；色相常辨类别，有序亮度/尺寸可辨数量等级",
          "RGB为加色，红+绿=黄、红+蓝=品、绿+蓝=青；CMYK为减色印刷模型"
        ]
      ],
      [
        "注记与图面",
        [
          "名称、说明、图幅注记",
          "水平、垂直、雁行、屈曲等字列；沿曲线应匹配地物走向",
          "视觉层次与图底关系：突出主题、避免符号遮盖、保持图面清晰"
        ]
      ]
    ],
    "recall": [
      [
        "名词解释：视觉变量。",
        "人眼可感知、用于区分图形符号的变化特征，如形状、大小、方向、颜色、网纹。"
      ],
      [
        "区分色相、亮度、彩度及用途。",
        "色相是颜色类别；亮度是明暗；彩度是饱和程度。类别用色相，有序量级可用明度。"
      ],
      [
        "说明RGB和CMYK的主要差异。",
        "RGB用于光的加色混合；CMYK用于色料减色印刷。"
      ]
    ],
    "check": [
      "地质岩性是无等级的类别，使用哪种颜色变化更合适？",
      "不同色相",
      "同色由浅到深表示大小",
      0,
      "不同色相更利于类别辨认。"
    ]
  },
  {
    "title": "第六章｜地图表示",
    "key": "先辨点线面三维、定性/定量、连续/离散、绝对/相对，再选符号表现法。",
    "branches": [
      [
        "点状和线状",
        [
          "定位符号以点位为基础；定性用形状或色相",
          "绝对比率二维符号面积∝数值，半径∝√数值；体积∝数值时线长∝立方根",
          "连续比率每值对应大小，分级比率同级共用大小",
          "动线可表达运动方向、路径，宽度常表示数量"
        ]
      ],
      [
        "面状定性与定量 ★",
        [
          "质底法：全域连续分布的定性分类；范围法：离散对象分布范围",
          "点值法：以点位置与数量表达离散数值分布",
          "等值线：连接相等数值；适宜连续量场；分层设色区分数值带",
          "分区统计图：统计区绝对量、结构等图表；等值区域：统计区密度/比率等相对量",
          "定位图表常基于观测站点表达统计结构/时序；网格法以单元表达"
        ]
      ],
      [
        "三维和动态",
        [
          "等高线可读高程但立体感有限；可加分层设色和晕渲",
          "等高距相同：等高线越密，坡度通常越大",
          "动态表示呈现对象位置与属性随时间变化"
        ]
      ]
    ],
    "recall": [
      [
        "什么是绝对比率符号？若面积数据比9:1，圆半径比多少？",
        "符号面积与表示数值的比值恒定。半径比3:1。"
      ],
      [
        "区分质底法和范围法。",
        "质底表示全域连续定性分类，例如土地类型；范围法表示离散对象的分布范围。"
      ],
      [
        "各县人口总量和人口密度分别选何表示方法？",
        "总量用统计区比例符号/分区统计图；密度用等值区域法，因为相对量更可比较。"
      ],
      [
        "为什么不能将不同高程点直接连成等高线？",
        "等高线连接高程相同的点；需要从观测值内插确定等值点。"
      ]
    ],
    "check": [
      "按省份人口密度由浅到深设色属于？",
      "分区统计图",
      "等值区域法",
      1,
      "颜色表达统计区相对量。"
    ]
  },
  {
    "title": "第七章｜地图图型",
    "key": "区分普通地图与专题地图的表达目的，再区分地形图、地理图、影像地图和地图集。",
    "branches": [
      [
        "普通地图",
        [
          "地形图：统一数学基础、规范、图式，几何精度与详细度较高；地理图：较强概括、反映基本分布规律",
          "自然要素：水系、地貌、土壤、植被；人文：居民地、交通、境界等",
          "三北：真北、磁北、坐标北；国家基本地形图依规定分幅、比例尺、坐标系统"
        ]
      ],
      [
        "专题地图 ★",
        [
          "地理底图+专题信息，目标单一、内容和表示方法多样",
          "自然、人文、环境等主题；解析、组合、综合等概括程度",
          "地理底图提供空间参照，设计看主题、数据、比例尺与区域"
        ]
      ],
      [
        "影像地图与地图集",
        [
          "影像地图用影像为重要底图信息，辅以必要符号、注记、数学要素",
          "地图集围绕共同目标，具有结构关系、风格一致和内在联系"
        ]
      ]
    ],
    "recall": [
      [
        "名词解释：专题地图，说明组成。",
        "突出某一或少数主题及关系，构成含专题信息与地理底图。"
      ],
      [
        "地形图与地理图的区别。",
        "地形图更详细且数学基础、图式和规范统一；地理图概括较强，表现地理要素基本分布规律。"
      ],
      [
        "三北分别是什么？",
        "真北、磁北、坐标北。"
      ],
      [
        "地图集和独立地图的集合有何区别？",
        "地图集统一主题及总体设计，有内在联系和结构。"
      ]
    ],
    "check": [
      "人口统计专题地图中，行政界线通常起什么作用？",
      "作为地理底图定位与参照",
      "代替人口专题数据",
      0,
      "行政区界提供统计空间单元。"
    ]
  },
  {
    "title": "第八章｜地图制图及出版",
    "key": "面向成图流程，把数字/电子、矢量/栅格、数据来源、总体设计、分幅编号与质量评价串起来。",
    "branches": [
      [
        "数据与数字制图",
        [
          "数字地图强调数字存储，电子地图强调电子显示应用，概念相关但不等同",
          "矢量用点线面坐标和拓扑/属性组织；栅格用规则像元或网格",
          "地面测量先控制后碎部；遥感可作几何和辐射处理；GNSS提供空间位置",
          "DEM数字高程模型、DOM数字正射影像、DLG数字线划图、DRG数字栅格图"
        ]
      ],
      [
        "编制与总体设计",
        [
          "数据获取、预处理、设计编辑、质量检查及输出",
          "总体设计明确用途、读者、图型、数学基础、内容、资料来源、符号和图面配置",
          "分幅编号使图幅容易接合、索引和定位；具体编号按题给规则计算"
        ]
      ],
      [
        "地图评价与出版",
        [
          "检查数学基础、几何精度、数据质量、表达适切性、符号可读性及图面一致性",
          "复制/出版需适宜的输出形式与质量控制；地图出版依相关规定"
        ]
      ]
    ],
    "recall": [
      [
        "简述数字地图与电子地图的区别。",
        "数字地图强调信息数字化存储；电子地图强调电子设备中的显示、交互与应用。"
      ],
      [
        "矢量和栅格地图各怎样保存空间信息？",
        "矢量以点线面坐标和关系表示；栅格以规则像元的值表示。"
      ],
      [
        "用三到五个步骤说明数字地图制作流程。",
        "获取数据→预处理→编辑设计→质量检查→输出。"
      ],
      [
        "进行地图评价时要考查什么？",
        "数学基础与精度、内容完整准确、符号及图面可读性、是否满足用途。"
      ]
    ],
    "check": [
      "数字地形图中一个像元存储一个高程值，采用什么结构？",
      "栅格",
      "矢量",
      0,
      "规则像元的数值表达为栅格结构。"
    ]
  }
];

function countNodes(node:MindmapNode):number {
  return 1+node.children.reduce((sum,child)=>sum+countNodes(child),0);
}
function MindmapBranch({node,expanded,initialOpen=false}:{node:MindmapNode;expanded:boolean;initialOpen?:boolean}) {
  const label=node.title;
  if(!node.children.length) return <li style={{whiteSpace:"pre-line"}}>{label}</li>;
  return <li style={{listStyle:"none"}}>
    <details open={expanded||initialOpen}>
      <summary style={{whiteSpace:"pre-line",color:label.startsWith("自测")?"#AD451F":undefined}}>{label}</summary>
      <ul>{node.children.map((child,i)=><MindmapBranch key={i} node={child} expanded={expanded}/>)}</ul>
    </details>
  </li>;
}
function ChapterMindmap({n}:{n:number}) {
  const root=cartographyMindmaps[n];
  const [expandAll,setExpandAll]=useState(false);
  const [revision,rerender]=useState(0);
  function setAll(value:boolean){setExpandAll(value);rerender(x=>x+1)}
  if(!root) return null;
  return <div className="chapterMindmap">
    <h3 style={{margin:"12px 0 4px"}}>完整思维导图（XMind）</h3>
    <p style={{whiteSpace:"pre-line",fontWeight:600,margin:"8px 0"}}>{root.title}</p>
    <small>{root.children.length} 节 · {countNodes(root)} 个节点（含章标题） · 页码对应矿大讲义印刷页</small>
    <div style={{display:"flex",flexWrap:"wrap",gap:4,margin:"8px 0"}}>
      <button onClick={()=>setAll(true)}>全部展开</button>
      <button onClick={()=>setAll(false)}>全部收起</button>
    </div>
    <div className="studyBranches" key={revision}>
      {root.children.map((node,i)=>
        <details key={i} open={expandAll||(!revision&&i===0)}>
          <summary><strong>{node.title}</strong><span>{node.children.length} 个分支</span></summary>
          <ul>{node.children.map((child,j)=><MindmapBranch key={j} node={child} expanded={expandAll}/>)}</ul>
        </details>
      )}
    </div>
    <details>
      <summary>全书总览 · 8章39节</summary>
      <p style={{whiteSpace:"pre-line"}}>{cartographyMindmaps[0].title}</p>
      <ul>{cartographyMindmaps[0].children.map((node,i)=><MindmapBranch key={i} node={node} expanded={false}/>)}</ul>
    </details>
  </div>
}
function ProjectionSketch() {
  return <figure style={{margin:"12px 0"}}>
    <svg role="img" aria-label="正轴方位、圆柱和圆锥投影经纬网简图" viewBox="0 0 480 148" style={{display:"block",width:"100%",maxWidth:640}} fill="none" stroke="currentColor" strokeWidth="1.5">
      <g transform="translate(78 62)">
        {[14,28,42,56].map(r=><circle key={r} r={r} />)}
        {[0,30,60,90,120,150].map(a=><line key={a} x1="-56" x2="56" transform={`rotate(${a})`}/>)}
      </g>
      <g transform="translate(184 16)">
        {[0,22,44,66,88,110].map(x=><line key={x} x1={x} y1="0" x2={x} y2="98"/>)}
        {[0,20,44,70,98].map(y=><line key={y} x1="0" y1={y} x2="110" y2={y}/>)}
      </g>
      <g transform="translate(400 12)">
        {[26,48,70,92,112].map(r=><path key={r} d={`M ${-r*Math.sin(Math.PI/6)} ${r*Math.cos(Math.PI/6)} A ${r} ${r} 0 0 0 ${r*Math.sin(Math.PI/6)} ${r*Math.cos(Math.PI/6)}`}/>)}
        {[-30,-15,0,15,30].map(a=><line key={a} x2={112*Math.sin(a*Math.PI/180)} y2={112*Math.cos(a*Math.PI/180)}/>)}
      </g>
      <g fill="currentColor" stroke="none" fontSize="13" textAnchor="middle">
        <text x="78" y="139">方位：同心圆</text><text x="239" y="139">圆柱：平行直线</text><text x="400" y="139">圆锥：同心圆弧</text>
      </g>
    </svg>
    <figcaption><small>正轴三类网形示意（非数值投影图）；方位经线夹角=经差，圆锥夹角小于经差。</small></figcaption>
  </figure>
}
export function CartographyStudy({id}:{id:string}) {
  const n=Number(id.slice(2)), guide=guides[n-1];
  const [open,show]=useState(true);
  const [answer,choose]=useState<number>();
  if(!guide) return <p>本单元导学暂不可用，仍可练习。</p>;
  const [question,a,b,correct,why]=guide.check;
  return <section className="unitStudy">
    <small>地图学全书章节复习 · 先学后测</small>
    <h2>{guide.title}</h2>
    <p>{guide.key}</p>
    <button aria-expanded={open} onClick={()=>show(!open)}>{open?"合上框架，试着回想":"展开框架，核对要点"}</button>
    {open && <>
      {n===3 && <ProjectionSketch/>}
      <ChapterMindmap n={n}/>
      <details><summary>本章核心速记（精简版）</summary>
        <div className="studyBranches">{guide.branches.map(([title,points])=>
          <details key={title}><summary>{title}<span>{points[0].split("；")[0]}</span></summary>
            <ul>{points.map(point=><li key={point}>{point}</li>)}</ul>
          </details>
        )}</div>
      </details>
    </>}
    <div className="studyCheck">
      <small>换个问法 · 自检，不计分</small>
      <p>{question}</p>
      {[a,b].map((v,i)=><button key={v} aria-pressed={answer===i} onClick={()=>choose(i)}>{v}</button>)}
      <div aria-live="polite">{answer!==undefined && <p><strong>{answer===correct?"答对了":"再辨一辨"} · {correct===0?a:b}</strong><br/>{why}</p>}</div>
    </div>
    <details open={!open}>
      <summary>闭卷默写 / 名词解释 / 简答与推导（{guide.recall.length}题，自评）</summary>
      <p>先合上导图，用自己的话回答或在纸上推导；再展开参考得分点。这里不计入自动判分。</p>
      {guide.recall.map(([q,solution],i)=><div key={q}>
        <p><strong>{i+1}.</strong> {q}</p>
        <textarea rows={3} aria-label={`自测第${i+1}题`} placeholder="先独立作答（或在纸上作答）"/>
        <details><summary>参考答案 / 推导关键点</summary><p>{solution}</p></details>
      </div>)}
    </details>
    <p><small>完整导图已按所提供 XMind 的章、节、节点层级接入。另附速记与自测，不是官方押题。完成后点击下方「开始本单元测验」进入原网站判分与错题追踪。</small></p>
  </section>
}

