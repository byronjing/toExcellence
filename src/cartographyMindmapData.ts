export type MindmapNode = {title:string; children:MindmapNode[]};
export const cartographyMindmaps:MindmapNode[] = [
  {
    "title": "地图学基础｜全书总览\n中国矿业大学  ·  8 章 39 节",
    "children": [
      {
        "title": "第一章 地图与地图学",
        "children": [
          {
            "title": "四特征与三要素",
            "children": []
          },
          {
            "title": "地图的历史  /  地图的基本特征和定义  /  地图的构成要素和主要功能",
            "children": []
          },
          {
            "title": "地图的分类和新型地图  /  地图制图方法概述  /  地图学的定义与学科体系  /  地图学的研究内容以及与其他学科的关系",
            "children": []
          }
        ]
      },
      {
        "title": "第二章 地图投影的基本理论",
        "children": [
          {
            "title": "变形椭圆与比例尺",
            "children": []
          },
          {
            "title": "地球体与坐标系统  /  地图比例尺  /  地图投影概述",
            "children": []
          },
          {
            "title": "地图投影的分类  /  地图投影的命名",
            "children": []
          }
        ]
      },
      {
        "title": "第三章 常见的地图投影",
        "children": [
          {
            "title": "三类投影推导与判图",
            "children": []
          },
          {
            "title": "方位投影  /  圆柱投影  /  圆锥投影",
            "children": []
          },
          {
            "title": "其它投影  /  地图投影的判别与选择",
            "children": []
          }
        ]
      },
      {
        "title": "第四章 地图概括",
        "children": [
          {
            "title": "取舍、简化与数量估算",
            "children": []
          },
          {
            "title": "概述  /  地图概括的内容和方法  /  地图概括的自动化和智能化",
            "children": []
          }
        ]
      },
      {
        "title": "第五章 地图符号",
        "children": [
          {
            "title": "变量、色彩与注记",
            "children": []
          },
          {
            "title": "地图符号—地图的语言  /  地图符号的视觉变量  /  地图的色彩",
            "children": []
          },
          {
            "title": "符号与图形的心理感受特点  /  地图注记",
            "children": []
          }
        ]
      },
      {
        "title": "第六章 地图表示",
        "children": [
          {
            "title": "根据数据选择表示方法",
            "children": []
          },
          {
            "title": "呈点状分布地理数据的表示  /  呈线状或带状分布地理数据的表示  /  呈面状分布地理数据的表示",
            "children": []
          },
          {
            "title": "三维空间信息的表示  /  地理信息的动态表示",
            "children": []
          }
        ]
      },
      {
        "title": "第七章 地图图型",
        "children": [
          {
            "title": "图型区别与底图设计",
            "children": []
          },
          {
            "title": "普通地图  /  专题地图  /  影像地图",
            "children": []
          },
          {
            "title": "地图集",
            "children": []
          }
        ]
      },
      {
        "title": "第八章 地图制图及出版",
        "children": [
          {
            "title": "分幅编号与成图检查",
            "children": []
          },
          {
            "title": "数字地图制图  /  地图设计  /  地图的分幅与编号",
            "children": []
          },
          {
            "title": "地图评价  /  地图的复制与出版",
            "children": []
          }
        ]
      }
    ]
  },
  {
    "title": "第一章 地图与地图学\n地图怎样传递空间信息？",
    "children": [
      {
        "title": "1.1  地图的历史  ·  p.1",
        "children": [
          {
            "title": "历史脉络",
            "children": [
              {
                "title": "早期用图形记录路线与方位",
                "children": []
              },
              {
                "title": "古代以测量和经纬网组织位置",
                "children": []
              },
              {
                "title": "近代航海推动投影发展",
                "children": []
              },
              {
                "title": "现代由数字数据库支持交互与更新",
                "children": []
              }
            ]
          },
          {
            "title": "中西对照",
            "children": [
              {
                "title": "托勒密以经纬度定位，讨论投影",
                "children": []
              },
              {
                "title": "裴秀《禹贡地域图》提出制图六体",
                "children": []
              },
              {
                "title": "墨卡托用等角圆柱投影服务航海",
                "children": []
              }
            ]
          },
          {
            "title": "制图六体",
            "children": [
              {
                "title": "分率定比例，准望定方位，道里定路程",
                "children": []
              },
              {
                "title": "高下、方邪、迂直用于校正起伏和曲折造成的距离差异",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.2  地图的基本特征和定义  ·  p.16",
        "children": [
          {
            "title": "地图定义",
            "children": [
              {
                "title": "依数学法则，将空间现象经过概括，用符号模型表达其分布与联系",
                "children": []
              }
            ]
          },
          {
            "title": "四项基本特征",
            "children": [
              {
                "title": "承载地理信息 → 记载性",
                "children": []
              },
              {
                "title": "遵循数学法则 → 可量测性",
                "children": []
              },
              {
                "title": "采用符号系统 → 直观性",
                "children": []
              },
              {
                "title": "有目的地概括 → 一览性",
                "children": []
              }
            ]
          },
          {
            "title": "自测  卫星原始影像为何不能直接当作地形图？",
            "children": [
              {
                "title": "能记录地表，但还需几何处理、选择概括及符号注记，才能满足地形图量测与判读要求",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.3  地图的构成要素和主要功能  ·  p.21",
        "children": [
          {
            "title": "三类构成要素",
            "children": [
              {
                "title": "数学要素确定位置和尺度，如投影、坐标网、比例尺",
                "children": []
              },
              {
                "title": "地理要素表达对象，如水系、道路和居民地",
                "children": []
              },
              {
                "title": "辅助要素帮助读图，如图名、图例、接图表",
                "children": []
              }
            ]
          },
          {
            "title": "四项功能",
            "children": [
              {
                "title": "认知 → 从分布发现规律",
                "children": []
              },
              {
                "title": "模拟 → 用空间模型分析情景",
                "children": []
              },
              {
                "title": "信息载负 → 储存位置与属性",
                "children": []
              },
              {
                "title": "信息传递 → 通过读图理解信息",
                "children": []
              }
            ]
          },
          {
            "title": "自测  比例尺为什么会出现两次？",
            "children": [
              {
                "title": "比例关系属于数学基础，图面上的比例尺标识又帮助读者用图",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.4  地图的分类和新型地图  ·  p.25",
        "children": [
          {
            "title": "分类依据",
            "children": [
              {
                "title": "按内容分普通地图与专题地图",
                "children": []
              },
              {
                "title": "按范围、用途、比例尺、载体还可另行分类",
                "children": []
              }
            ]
          },
          {
            "title": "新型地图",
            "children": [
              {
                "title": "网络地图支持在线检索与更新",
                "children": []
              },
              {
                "title": "动态地图表达时间过程",
                "children": []
              },
              {
                "title": "三维地图支持视角变化和空间观察",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.5  地图制图方法概述  ·  p.31",
        "children": [
          {
            "title": "普通地图",
            "children": [
              {
                "title": "实测成图 → 地面测量或摄影测量获取位置",
                "children": []
              },
              {
                "title": "编绘成图 → 选已有资料，统一基础后概括编绘",
                "children": []
              }
            ]
          },
          {
            "title": "专题地图",
            "children": [
              {
                "title": "明确主题和指标 → 处理统计或观测数据",
                "children": []
              },
              {
                "title": "选地理底图 → 设计专题符号 → 验证表达效果",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.6  地图学的定义与学科体系  ·  p.35",
        "children": [
          {
            "title": "地图学研究什么？",
            "children": [
              {
                "title": "研究地图的理论、设计、制作、传播和使用",
                "children": []
              },
              {
                "title": "地图是研究对象，也可作为研究其他现象的工具",
                "children": []
              }
            ]
          },
          {
            "title": "学科分工",
            "children": [
              {
                "title": "理论研究表达原理，制图技术解决制作问题",
                "children": []
              },
              {
                "title": "地图应用关注读图、量测和空间分析",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "1.7  地图学的研究内容以及与其他学科的关系  ·  p.39",
        "children": [
          {
            "title": "研究视角",
            "children": [
              {
                "title": "信息传输研究制图者到用图者的传递",
                "children": []
              },
              {
                "title": "符号学关注形式、含义及使用者",
                "children": []
              },
              {
                "title": "认知研究关注读者怎样理解图形",
                "children": []
              }
            ]
          },
          {
            "title": "学科联系",
            "children": [
              {
                "title": "测量学提供位置，遥感提供观测",
                "children": []
              },
              {
                "title": "地理学解释分布，GIS 管理与分析数据",
                "children": []
              }
            ]
          },
          {
            "title": "自测  用校园导航图说清四项特征",
            "children": [
              {
                "title": "记录建筑与道路，按比例定位，用图标区分设施，舍去不影响通行的细节",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第二章 地图投影的基本理论\n球面变成平面，怎样量化失真？",
    "children": [
      {
        "title": "2.1  地球体与坐标系统  ·  p.47",
        "children": [
          {
            "title": "地球形体的三级逼近",
            "children": [
              {
                "title": "自然表面 → 大地水准面 → 参考椭球面 → 简化球面",
                "children": []
              },
              {
                "title": "大地水准面是与平均海水面相吻合并延伸到陆地下的重力等位面",
                "children": []
              },
              {
                "title": "椭球便于精算，球面便于推导",
                "children": []
              }
            ]
          },
          {
            "title": "三种纬度看哪条线？",
            "children": [
              {
                "title": "大地纬度 B → 椭球法线与赤道面夹角",
                "children": []
              },
              {
                "title": "天文纬度 Φ → 铅垂线与天球赤道面夹角",
                "children": []
              },
              {
                "title": "地心纬度 ψ → 地心连线与赤道面夹角",
                "children": []
              }
            ]
          },
          {
            "title": "高程与基准",
            "children": [
              {
                "title": "大地高 h 从椭球面起算，正高 H 从大地水准面起算",
                "children": []
              },
              {
                "title": "正常高 Hγ 对应似大地水准面，h = Hγ + 高程异常",
                "children": []
              },
              {
                "title": "CGCS2000 是大地坐标系，1985 国家高程基准用于高程",
                "children": []
              }
            ]
          },
          {
            "title": "微分弧长",
            "children": [
              {
                "title": "球面经向 R dφ，纬向 R cosφ dλ",
                "children": []
              },
              {
                "title": "椭球经向 M dB，纬向 N cosB dλ",
                "children": []
              },
              {
                "title": "M 为子午圈曲率半径，N 为卯酉圈曲率半径",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "2.2  地图比例尺  ·  p.57",
        "children": [
          {
            "title": "主比例尺与局部比例尺",
            "children": [
              {
                "title": "主比例尺 1∶M₀ 表示整体缩小关系",
                "children": []
              },
              {
                "title": "局部比例尺 = μ/M₀，随位置与方向变化",
                "children": []
              },
              {
                "title": "变比例尺图可有意放大中心、压缩外围",
                "children": []
              }
            ]
          },
          {
            "title": "表示和量测",
            "children": [
              {
                "title": "数字式、文字式、图解式",
                "children": []
              },
              {
                "title": "同单位下实地水平距离约为图距 × 分母",
                "children": []
              },
              {
                "title": "分母增大 → 比例尺变小 → 同图幅覆盖范围增大",
                "children": []
              }
            ]
          },
          {
            "title": "自测  1∶5 万图上 3.6 cm，实地多远？",
            "children": [
              {
                "title": "忽略局部变形，3.6 × 50 000 cm = 1.8 km",
                "children": []
              },
              {
                "title": "0.1 mm 对应 5 m，这是按图解分辨力估算的距离",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "2.3  地图投影概述  ·  p.61",
        "children": [
          {
            "title": "投影与球面极坐标",
            "children": [
              {
                "title": "用函数 x = f(φ,λ)、y = g(φ,λ) 建立曲面到平面的对应",
                "children": []
              },
              {
                "title": "Z 为与投影中心的球心角，α 为方位角",
                "children": []
              },
              {
                "title": "经差和弧长公式中的角度用弧度",
                "children": []
              }
            ]
          },
          {
            "title": "比值与变形",
            "children": [
              {
                "title": "消去主比例尺影响后，μ = ds′/ds，长度变形为 μ−1",
                "children": []
              },
              {
                "title": "P = dF′/dF，面积变形为 P−1",
                "children": []
              },
              {
                "title": "角度变形为投影前后对应角之差",
                "children": []
              }
            ]
          },
          {
            "title": "变形椭圆",
            "children": [
              {
                "title": "微分单位圆映成椭圆，长短半轴 a、b 是极大和极小长度比",
                "children": []
              },
              {
                "title": "主方向在投影前后都正交，α₁ 从长轴对应的原方向量起",
                "children": []
              },
              {
                "title": "μ² = a² cos²α₁ + b² sin²α₁",
                "children": []
              },
              {
                "title": "最大角度变形满足 sin(ω/2) = (a−b)/(a+b)",
                "children": []
              }
            ]
          },
          {
            "title": "经纬线与主方向",
            "children": [
              {
                "title": "m、n 为经纬线长度比，θ 为投影后夹角",
                "children": []
              },
              {
                "title": "a²+b² = m²+n²，P = ab = mn sinθ",
                "children": []
              },
              {
                "title": "仅当经纬线正交时才直接用 P = mn",
                "children": []
              }
            ]
          },
          {
            "title": "自测  若 a = 1.25，b = 0.8，如何定性？",
            "children": [
              {
                "title": "P = 1，局部等积。a ≠ b，角度有变形",
                "children": []
              },
              {
                "title": "ω = 2 arcsin(0.45/2.05) ≈ 25.36°",
                "children": []
              },
              {
                "title": "仅凭一点不能判断整张图的性质",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "2.4  地图投影的分类  ·  p.69",
        "children": [
          {
            "title": "依变形性质",
            "children": [
              {
                "title": "等角 → 各方向局部长度比相同，即 a = b",
                "children": []
              },
              {
                "title": "等积 → ab = 1，形状仍可能改变",
                "children": []
              },
              {
                "title": "等距 → 指定方向或线上的长度比为 1",
                "children": []
              },
              {
                "title": "任意投影可折中分配多种变形",
                "children": []
              }
            ]
          },
          {
            "title": "依构成方法",
            "children": [
              {
                "title": "几何投影按辅助面分方位、圆柱和圆锥",
                "children": []
              },
              {
                "title": "按轴位分正轴、横轴和斜轴，按接触关系分切与割",
                "children": []
              },
              {
                "title": "非几何构成可按经纬网特征分伪投影、多圆锥等",
                "children": []
              }
            ]
          },
          {
            "title": "自测  经纬网正交能推出等角吗？",
            "children": [
              {
                "title": "不能。正交还须 m = n，例如 m = 2、n = 1 时仍会拉伸形状",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "2.5  地图投影的命名  ·  p.73",
        "children": [
          {
            "title": "命名拆解",
            "children": [
              {
                "title": "先找性质，再找轴位、切割关系、辅助面",
                "children": []
              },
              {
                "title": "人名与几何名称可能指同一投影",
                "children": []
              }
            ]
          },
          {
            "title": "自测  拆解高斯–克吕格投影",
            "children": [
              {
                "title": "等角、横轴、切、椭圆柱。中央经线长度比为 1",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第三章 常见的地图投影\n由经纬网识别投影，再用长度比推导",
    "children": [
      {
        "title": "3.1  方位投影  ·  p.77",
        "children": [
          {
            "title": "球面方位投影",
            "children": [
              {
                "title": "ρ = f(Z)，δ = α，x = ρ cosδ，y = ρ sinδ",
                "children": []
              },
              {
                "title": "径向 μ₁ = (dρ/dZ)/R，横向 μ₂ = ρ/(R sinZ)",
                "children": []
              },
              {
                "title": "正轴北极中心时 Z = π/2−φ，δ = λ",
                "children": []
              }
            ]
          },
          {
            "title": "等积与等距",
            "children": [
              {
                "title": "等积令 μ₁μ₂ = 1 → ρ dρ = R² sinZ dZ",
                "children": []
              },
              {
                "title": "取 ρ(0) = 0 得 ρ = 2R sin(Z/2)",
                "children": []
              },
              {
                "title": "等距令 μ₁ = 1 → ρ = RZ，保证从中心出发的距离",
                "children": []
              }
            ]
          },
          {
            "title": "透视方位的三个视点",
            "children": [
              {
                "title": "正射 → 无穷远，ρ = R sinZ，只画可见半球",
                "children": []
              },
              {
                "title": "球面立体 → 对跖点，ρ = 2R tan(Z/2)，等角",
                "children": []
              },
              {
                "title": "球心 → 球心，ρ = R tanZ，Z < 90°，大圆投成直线",
                "children": []
              }
            ]
          },
          {
            "title": "自测  以徐州为中心标航空里程圈，用哪种？",
            "children": [
              {
                "title": "斜轴等距方位。由徐州到各点的球面距离按比例正确，任意两城间不保证",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "3.2  圆柱投影  ·  p.88",
        "children": [
          {
            "title": "正轴圆柱通式",
            "children": [
              {
                "title": "球面 x 沿经向，y 沿纬向，λ 为相对中央经线的经差",
                "children": []
              },
              {
                "title": "x = f(φ)，y = cλ，c = R cosφₖ，切式 c = R",
                "children": []
              },
              {
                "title": "m = (dx/dφ)/R，n = c/(R cosφ)",
                "children": []
              }
            ]
          },
          {
            "title": "墨卡托 Mercator",
            "children": [
              {
                "title": "等角 m = n → dx = c secφ dφ",
                "children": []
              },
              {
                "title": "赤道取 x = 0，得 x = c ln tan(π/4+φ/2)",
                "children": []
              },
              {
                "title": "P = n²，高纬面积放大，无法画出两极",
                "children": []
              },
              {
                "title": "等角航线为直线，球面最短路线通常走大圆劣弧",
                "children": []
              }
            ]
          },
          {
            "title": "等积与等距圆柱",
            "children": [
              {
                "title": "等积 mn = 1 → dx = (R²/c) cosφ dφ → x = (R²/c) sinφ",
                "children": []
              },
              {
                "title": "等距 m = 1 → x = Rφ",
                "children": []
              },
              {
                "title": "相同纬差向高纬，纬线间距在等角图增大、等积图减小、等距图不变",
                "children": []
              }
            ]
          },
          {
            "title": "高斯与 UTM",
            "children": [
              {
                "title": "高斯为横轴切式，中央经线尺度 1，常用 6° 或 3° 带",
                "children": []
              },
              {
                "title": "高斯 6° 带 L₀ = (6n−3)°，3° 带 L₀ = 3n°",
                "children": []
              },
              {
                "title": "UTM 为横轴割式，中央经线尺度 0.9996，常规 6° 带从西经 180° 起编号",
                "children": []
              },
              {
                "title": "UTM 中央经线 L₀ = (6n−183)°，勿套高斯带号",
                "children": []
              }
            ]
          },
          {
            "title": "自测  东经 117° 在哪一带？",
            "children": [
              {
                "title": "高斯 6° 带为 20 带，3° 带为 39 带",
                "children": []
              },
              {
                "title": "UTM 常规为 50 带，三者中央经线恰好都是 117°E",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "3.3  圆锥投影  ·  p.108",
        "children": [
          {
            "title": "正轴圆锥通式",
            "children": [
              {
                "title": "北半球以锥顶展开点为原点，ρ = f(φ)，δ = σλ",
                "children": []
              },
              {
                "title": "x = −ρ cosδ，y = ρ sinδ，通常 0 < σ < 1",
                "children": []
              },
              {
                "title": "纬度升高时 ρ 减小，故 m = −(dρ/dφ)/R",
                "children": []
              },
              {
                "title": "纬向弧长 ρ dδ 除以 R cosφ dλ，得 n = σρ/(R cosφ)",
                "children": []
              }
            ]
          },
          {
            "title": "等角圆锥",
            "children": [
              {
                "title": "令 m = n → −dρ/ρ = σ secφ dφ",
                "children": []
              },
              {
                "title": "记 t = tan(π/4+φ/2)，积分得 ρ = K/t^σ",
                "children": []
              },
              {
                "title": "切式 σ = sinφ₀，K = R cotφ₀ · t₀^σ",
                "children": []
              },
              {
                "title": "割式取两标准纬线 n₁ = n₂ = 1",
                "children": []
              },
              {
                "title": "rᵢ = R cosφᵢ，σ = ln(r₁/r₂)/ln(t₂/t₁)，K = r₁t₁^σ/σ",
                "children": []
              }
            ]
          },
          {
            "title": "等积与等距圆锥",
            "children": [
              {
                "title": "等积 mn = 1 → ρ dρ = −(R²/σ) cosφ dφ",
                "children": []
              },
              {
                "title": "积分得 ρ² = C−(2R²/σ) sinφ",
                "children": []
              },
              {
                "title": "等距 m = 1 → ρ = C−Rφ",
                "children": []
              },
              {
                "title": "用标准纬线确定常数，再回代检查",
                "children": []
              }
            ]
          },
          {
            "title": "自测  同经线还是同纬线变形相同？",
            "children": [
              {
                "title": "正轴圆锥的 m、n 只随纬度变化，故同纬线变形相同",
                "children": []
              },
              {
                "title": "δ 是展开后经线夹角，不能当成锥体半顶角",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "3.4  其它投影  ·  p.128",
        "children": [
          {
            "title": "先看纬线，再看经线",
            "children": [
              {
                "title": "伪圆柱 → 纬线平行直线，非中央经线通常弯曲",
                "children": []
              },
              {
                "title": "伪圆锥 → 纬线同心圆弧，多数经线弯曲",
                "children": []
              },
              {
                "title": "多圆锥 → 纬线为同轴而不同心的圆弧",
                "children": []
              },
              {
                "title": "伪方位 → 保留圆形纬线特征，改变经线形状",
                "children": []
              }
            ]
          },
          {
            "title": "世界地图举例",
            "children": [
              {
                "title": "桑逊与摩尔威德均可作等积世界图",
                "children": []
              },
              {
                "title": "古德分瓣投影以图面不连续换取部分区域变形减小",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "3.5  地图投影的判别与选择  ·  p.133",
        "children": [
          {
            "title": "识图顺序",
            "children": [
              {
                "title": "先定轴位，再看经纬线形状和平行、同心关系",
                "children": []
              },
              {
                "title": "正轴放射网中，夹角等于经差看方位，小于经差看普通圆锥",
                "children": []
              },
              {
                "title": "再查等纬差间距、网格面积及标准线",
                "children": []
              }
            ]
          },
          {
            "title": "选图答题顺序",
            "children": [
              {
                "title": "用途决定优先保角、保面积或保指定距离",
                "children": []
              },
              {
                "title": "区域位置与延伸方向决定轴位及辅助面",
                "children": []
              },
              {
                "title": "结合比例尺、范围与精度要求安排标准线",
                "children": []
              }
            ]
          },
          {
            "title": "自测  中纬度东西狭长地区做土地面积比较",
            "children": [
              {
                "title": "正轴等积圆锥，面积比较要求等积",
                "children": []
              },
              {
                "title": "沿纬向延伸适合圆锥，可设两条标准纬线分散变形",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第四章 地图概括\n缩小地图时，哪些信息必须保留？",
    "children": [
      {
        "title": "4.1  概述  ·  p.141",
        "children": [
          {
            "title": "概括的实质 Map Generalization",
            "children": [
              {
                "title": "依据目的和比例尺，对地理信息进行取舍与化简",
                "children": []
              },
              {
                "title": "保留区域特征、空间结构和重要关系",
                "children": []
              }
            ]
          },
          {
            "title": "两对矛盾",
            "children": [
              {
                "title": "详细性与清晰性 → 信息越密，越易互相遮挡",
                "children": []
              },
              {
                "title": "地理适应性与几何精确性 → 保持关系有时需要局部移位",
                "children": []
              }
            ]
          },
          {
            "title": "影响因素",
            "children": [
              {
                "title": "先看用途、主题、比例尺和区域特点",
                "children": []
              },
              {
                "title": "再查资料质量、图解限制与编图者判断",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "4.2  地图概括的内容和方法  ·  p.145",
        "children": [
          {
            "title": "数据预处理",
            "children": [
              {
                "title": "检查来源、时效、精度、坐标基准和单位",
                "children": []
              },
              {
                "title": "统一分类编码，清除重复，修复断线与面缝隙",
                "children": []
              }
            ]
          },
          {
            "title": "四种量表",
            "children": [
              {
                "title": "定名只分类，如土地类型",
                "children": []
              },
              {
                "title": "顺序可排序，如道路等级",
                "children": []
              },
              {
                "title": "间距可比差值，如摄氏温度",
                "children": []
              },
              {
                "title": "比率有真实零点，如人口，可比较倍数",
                "children": []
              }
            ]
          },
          {
            "title": "选取指标",
            "children": [
              {
                "title": "资格法定门槛，如人口达到 5 万",
                "children": []
              },
              {
                "title": "定额法定数量，如每平方厘米保留 3 个",
                "children": []
              },
              {
                "title": "区域指标因地而异，稀疏区可降低门槛",
                "children": []
              }
            ]
          },
          {
            "title": "开方根规律",
            "children": [
              {
                "title": "同区域同类对象，M 为比例尺分母",
                "children": []
              },
              {
                "title": "N新 = N原 × √(M原/M新)，用于估计保留数",
                "children": []
              },
              {
                "title": "先算数量，再按重要性与空间分布选对象",
                "children": []
              }
            ]
          },
          {
            "title": "简化与夸张",
            "children": [
              {
                "title": "分类合并减少类别，线形简化舍弃次要弯曲",
                "children": []
              },
              {
                "title": "相邻小面可合并，狭长面可降为线",
                "children": []
              },
              {
                "title": "重要小物体可放大，符号冲突可移位",
                "children": []
              }
            ]
          },
          {
            "title": "自测  1∶5 万缩到 1∶20 万，100 个村留几个？",
            "children": [
              {
                "title": "100 × √(5/20) = 50 个",
                "children": []
              },
              {
                "title": "这是基础估计。交通节点、孤立居民地等还要单独判断",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "4.3  地图概括的自动化和智能化  ·  p.169",
        "children": [
          {
            "title": "自动概括流程",
            "children": [
              {
                "title": "识别冲突 → 选择算子 → 执行 → 评价 → 必要时调整",
                "children": []
              }
            ]
          },
          {
            "title": "两类工具",
            "children": [
              {
                "title": "Delaunay 三角网刻画邻近关系，辅助识别群组",
                "children": []
              },
              {
                "title": "道格拉斯–普克法找距首尾连线最远的点，超阈值就分段递归",
                "children": []
              }
            ]
          },
          {
            "title": "自测  简化后河流与桥不再相交怎么办？",
            "children": [
              {
                "title": "把桥位及关键交点设为约束，联合处理道路与河流，重查连通性",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第五章 地图符号\n怎样让人一眼看懂符号？",
    "children": [
      {
        "title": "5.1  地图符号—地图的语言  ·  p.181",
        "children": [
          {
            "title": "符号的作用",
            "children": [
              {
                "title": "定位对象，区分类别，比较数量，表达结构和联系",
                "children": []
              }
            ]
          },
          {
            "title": "五种分类角度",
            "children": [
              {
                "title": "比例关系 → 依比例、半依比例、不依比例",
                "children": []
              },
              {
                "title": "视点 → 俯视、侧视等",
                "children": []
              },
              {
                "title": "定位关系 → 定位与非定位",
                "children": []
              },
              {
                "title": "抽象程度 → 从象形到抽象几何",
                "children": []
              },
              {
                "title": "空间维度 → 点、线、面、体及动态符号",
                "children": []
              }
            ]
          },
          {
            "title": "自测  双线公路被画宽，路长仍按比例，归哪类？",
            "children": [
              {
                "title": "半依比例。沿中心线量长度，符号宽度不能直接还原路宽",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "5.2  地图符号的视觉变量  ·  p.189",
        "children": [
          {
            "title": "视觉变量 Visual Variable",
            "children": [
              {
                "title": "形状与色相区分类别，尺寸表示数量",
                "children": []
              },
              {
                "title": "亮度与疏密体现顺序，方向体现走向",
                "children": []
              },
              {
                "title": "网纹改变内部排列，动态变量可表示过程",
                "children": []
              }
            ]
          },
          {
            "title": "组合原则",
            "children": [
              {
                "title": "不同变量分别承载不同属性，避免互相干扰",
                "children": []
              },
              {
                "title": "同一属性可用两种一致的线索增强辨识度",
                "children": []
              }
            ]
          },
          {
            "title": "自测  同时表示城市类型和人口如何设计？",
            "children": [
              {
                "title": "用色相区分类型，圆面积对应人口，图例分别解释两者",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "5.3  地图的色彩  ·  p.194",
        "children": [
          {
            "title": "色彩三属性",
            "children": [
              {
                "title": "色相指颜色类别，亮度指明暗，彩度指鲜艳程度",
                "children": []
              }
            ]
          },
          {
            "title": "混色与输出",
            "children": [
              {
                "title": "屏幕 RGB 加色，红光加绿光得黄光",
                "children": []
              },
              {
                "title": "印刷 CMYK 减色，青、品红、黄配合黑版",
                "children": []
              }
            ]
          },
          {
            "title": "配色选择",
            "children": [
              {
                "title": "类别用定性色，单向等级用顺序色",
                "children": []
              },
              {
                "title": "距平或增减以零为中心，用两端不同色相的发散色",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "5.4  符号与图形的心理感受特点  ·  p.203",
        "children": [
          {
            "title": "图形与背景",
            "children": [
              {
                "title": "增强主体对比，弱化底图，用留白分开相邻对象",
                "children": []
              },
              {
                "title": "相近、相似或连续的元素容易被看作一组",
                "children": []
              }
            ]
          },
          {
            "title": "视觉分辨",
            "children": [
              {
                "title": "线过细会消失，间隔过小会粘连",
                "children": []
              },
              {
                "title": "按最终输出尺寸检查，兼顾色觉差异和灰度阅读",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "5.5  地图注记  ·  p.208",
        "children": [
          {
            "title": "注记类别",
            "children": [
              {
                "title": "名称注记识别对象，说明注记补充属性",
                "children": []
              },
              {
                "title": "图幅注记说明图名、图号等图幅信息",
                "children": []
              }
            ]
          },
          {
            "title": "字列与对象",
            "children": [
              {
                "title": "水平、垂直、雁行、屈曲四种常用字列",
                "children": []
              },
              {
                "title": "点状对象邻近标注，面状对象适当拉开字距",
                "children": []
              },
              {
                "title": "屈曲字列顺应河流等线状对象，避免急转倒置",
                "children": []
              }
            ]
          },
          {
            "title": "自测  河名与桥名重叠时如何改？",
            "children": [
              {
                "title": "沿河调整河名位置，优先保留桥名与桥位的对应，必要时加引线",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第六章 地图表示\n拿到一组数据，怎样选表示方法？",
    "children": [
      {
        "title": "6.1  呈点状分布地理数据的表示  ·  p.215",
        "children": [
          {
            "title": "定位符号法",
            "children": [
              {
                "title": "符号定位点对应对象位置，形状或颜色区分类别",
                "children": []
              },
              {
                "title": "可用分割圆表示结构，用并列图形表示变化",
                "children": []
              }
            ]
          },
          {
            "title": "两组独立分类",
            "children": [
              {
                "title": "绝对比率严格按数值比例编码，条件比率人为调整差异",
                "children": []
              },
              {
                "title": "连续比率逐值定尺寸，分级比率同级共用尺寸",
                "children": []
              }
            ]
          },
          {
            "title": "尺寸换算",
            "children": [
              {
                "title": "圆面积正比于数值 → r₂/r₁ = √(Q₂/Q₁)",
                "children": []
              },
              {
                "title": "球体积正比于数值 → r₂/r₁ = ∛(Q₂/Q₁)",
                "children": []
              }
            ]
          },
          {
            "title": "定位图表法",
            "children": [
              {
                "title": "在观测位置放图表，表达时间序列或内部结构，如气象站月雨量",
                "children": []
              }
            ]
          },
          {
            "title": "自测  人口从 4 万到 36 万，圆半径从 2 mm 变为多少？",
            "children": [
              {
                "title": "绝对面积比为 9，半径比为 3，故为 6 mm",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "6.2  呈线状或带状分布地理数据的表示  ·  p.228",
        "children": [
          {
            "title": "静态线状对象",
            "children": [
              {
                "title": "线型和色相区分类型，线宽或等级表示数量差异",
                "children": []
              },
              {
                "title": "带状对象在大比例尺下可按边界绘成面",
                "children": []
              }
            ]
          },
          {
            "title": "动线法",
            "children": [
              {
                "title": "路径表路线，箭头表方向，宽度表流量",
                "children": []
              },
              {
                "title": "实际路线强调经过位置，示意流线强调起讫联系",
                "children": []
              }
            ]
          },
          {
            "title": "自测  客运量与铁路等级如何避免混淆？",
            "children": [
              {
                "title": "流带宽度表示客运量，底图线型表示等级，分别设图例",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "6.3  呈面状分布地理数据的表示  ·  p.234",
        "children": [
          {
            "title": "先判断空间性质",
            "children": [
              {
                "title": "全区划分互斥类别 → 质底法，如土地利用",
                "children": []
              },
              {
                "title": "现象局部出现且范围可交叠 → 范围法，如作物分布",
                "children": []
              }
            ]
          },
          {
            "title": "离散数量与连续场",
            "children": [
              {
                "title": "点值法用等值点表现数量与疏密，点位未必是个体位置",
                "children": []
              },
              {
                "title": "等值线连同值点，适合气温等连续场，通常需要插值",
                "children": []
              }
            ]
          },
          {
            "title": "统计区的绝对量和相对量",
            "children": [
              {
                "title": "分区统计图法 → 各区放统计图，比较总量或结构",
                "children": []
              },
              {
                "title": "等值区域法 → 按统计区着色，比较密度、比例等相对指标",
                "children": []
              },
              {
                "title": "统计区边界产生的突变并不说明自然现象突然变化",
                "children": []
              }
            ]
          },
          {
            "title": "自测  各县人口、人口密度、人口聚居格局分别怎么画？",
            "children": [
              {
                "title": "总量用分区比例圆，密度用分级设色，聚居格局可用点值法",
                "children": []
              },
              {
                "title": "若只有县级总数，点位配置需要额外分布依据",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "6.4  三维空间信息的表示  ·  p.245",
        "children": [
          {
            "title": "等高线判读",
            "children": [
              {
                "title": "同线同高，等高距固定时线密坡陡、线疏坡缓",
                "children": []
              },
              {
                "title": "谷线附近等高线凸向高处，山脊处凸向低处",
                "children": []
              }
            ]
          },
          {
            "title": "量测坡度",
            "children": [
              {
                "title": "坡度角 β = arctan(高差/水平距离)",
                "children": []
              },
              {
                "title": "1∶1 万图上相邻线距 2 mm，等高距 5 m → 水平距 20 m，坡度 25%",
                "children": []
              }
            ]
          },
          {
            "title": "表示方法取舍",
            "children": [
              {
                "title": "分层设色便于比较高程带，晕渲强化起伏感",
                "children": []
              },
              {
                "title": "等高线适于量测，叠加晕渲时控制明暗对比",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "6.5  地理信息的动态表示  ·  p.250",
        "children": [
          {
            "title": "时间如何编码？",
            "children": [
              {
                "title": "顺序、持续时间和变化速率可映射到动画播放",
                "children": []
              },
              {
                "title": "逐帧表示过程，实时响应依据交互或观测刷新，扩展现实结合场景",
                "children": []
              }
            ]
          },
          {
            "title": "自测  比较十年内热岛变化，逐年自动调色有什么风险？",
            "children": [
              {
                "title": "同色可能代表不同温度，跨年比较失真。固定色标、范围和时间步长",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第七章 地图图型\n从读图目的判断地图图型",
    "children": [
      {
        "title": "7.1  普通地图  ·  p.261",
        "children": [
          {
            "title": "普通地图 General Map",
            "children": [
              {
                "title": "相对均衡表示自然及社会人文要素，关注相互关系",
                "children": []
              }
            ]
          },
          {
            "title": "地形图与地理图",
            "children": [
              {
                "title": "地形图数学基础和图式统一，便于定位量测",
                "children": []
              },
              {
                "title": "地理图概括程度较高，突出区域分布特征",
                "children": []
              },
              {
                "title": "还要比较用途、规范和精度，不能只看比例尺",
                "children": []
              }
            ]
          },
          {
            "title": "要素组织",
            "children": [
              {
                "title": "自然要素看水系连通、地貌骨架及植被界限",
                "children": []
              },
              {
                "title": "人文要素看居民地等级、交通网络和境界关系",
                "children": []
              }
            ]
          },
          {
            "title": "三北方向",
            "children": [
              {
                "title": "真北沿真子午线，磁北沿磁针北端方向，坐标北沿纵坐标轴正向",
                "children": []
              },
              {
                "title": "磁偏角联系真北与磁北，子午线收敛角联系真北与坐标北",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "7.2  专题地图  ·  p.270",
        "children": [
          {
            "title": "专题地图 Thematic Map",
            "children": [
              {
                "title": "由地理基础与专题内容组成，突出特定现象或关系",
                "children": []
              }
            ]
          },
          {
            "title": "地理底图如何取舍？",
            "children": [
              {
                "title": "留下定位、比较和解释主题必需的地物",
                "children": []
              },
              {
                "title": "降低底图视觉强度，避免与专题符号争夺注意",
                "children": []
              }
            ]
          },
          {
            "title": "自测  做徐州地铁客流图，底图留哪些？",
            "children": [
              {
                "title": "保留站点、线路、换乘关系和必要地标，弱化普通建筑与小路",
                "children": []
              },
              {
                "title": "统一工作日与节假日口径，按站点客流设计比例符号",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "7.3  影像地图  ·  p.276",
        "children": [
          {
            "title": "影像与地图信息",
            "children": [
              {
                "title": "遥感影像提供连续纹理，符号、注记与格网补充识别和定位",
                "children": []
              }
            ]
          },
          {
            "title": "制作与限制",
            "children": [
              {
                "title": "几何纠正、正射处理、镶嵌与色调平衡后叠加要素",
                "children": []
              },
              {
                "title": "检查拍摄日期、分辨率、云影遮挡和配准误差",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "7.4  地图集  ·  p.282",
        "children": [
          {
            "title": "地图集的整体性",
            "children": [
              {
                "title": "围绕统一主题或区域，由相互联系的地图按逻辑编排",
                "children": []
              },
              {
                "title": "统一设计、指标口径和符号，便于图间比较",
                "children": []
              }
            ]
          },
          {
            "title": "自测  把各市地图装订到一起就是地图集吗？",
            "children": [
              {
                "title": "还要有统一编制目的、内容体系、编排次序和协调的表达规范",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "title": "第八章 地图制图及出版\n从数据加工到分幅出版",
    "children": [
      {
        "title": "8.1  数字地图制图  ·  p.289",
        "children": [
          {
            "title": "数字地图与电子地图",
            "children": [
              {
                "title": "数字地图强调编码存储与计算处理，电子地图强调屏幕显示和交互",
                "children": []
              }
            ]
          },
          {
            "title": "矢量与栅格",
            "children": [
              {
                "title": "矢量用坐标和拓扑描述点线面，适合路网分析",
                "children": []
              },
              {
                "title": "栅格按像元记录数值，适合影像与连续场运算",
                "children": []
              }
            ]
          },
          {
            "title": "4D 产品",
            "children": [
              {
                "title": "DLG 数字线划图，DRG 数字栅格地图",
                "children": []
              },
              {
                "title": "DEM 数字高程模型，DOM 数字正射影像图",
                "children": []
              }
            ]
          },
          {
            "title": "数字制图流程",
            "children": [
              {
                "title": "采集 → 校正和建库 → 综合编绘 → 符号注记 → 检查输出",
                "children": []
              },
              {
                "title": "采集设备、GIS 与制图软件、显示和印刷设备分工协作",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "8.2  地图设计  ·  p.296",
        "children": [
          {
            "title": "总体设计",
            "children": [
              {
                "title": "确定读者、用途、区域、比例尺、投影、分幅和载体",
                "children": []
              }
            ]
          },
          {
            "title": "内容与图面",
            "children": [
              {
                "title": "分配主图、附图、图例、图名和说明的位置",
                "children": []
              },
              {
                "title": "先做样图，检查视觉层次、最小符号和输出尺寸",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "8.3  地图的分幅与编号  ·  p.304",
        "children": [
          {
            "title": "分幅与编号",
            "children": [
              {
                "title": "分幅确定每幅范围，编号提供唯一检索标识",
                "children": []
              },
              {
                "title": "经纬线分幅方便跨区接图，矩形分幅便于局部工程使用",
                "children": []
              }
            ]
          },
          {
            "title": "百万分之一母幅",
            "children": [
              {
                "title": "中国常规纬度带每幅经差 6°、纬差 4°",
                "children": []
              },
              {
                "title": "北纬每 4° 自赤道起按 A、B、C… 排行",
                "children": []
              },
              {
                "title": "经度自 180°W 向东每 6° 一列，东经 L 所在列为 ⌊L/6⌋+31",
                "children": []
              },
              {
                "title": "界线上点按题设归属处理，先确认新旧编号",
                "children": []
              }
            ]
          },
          {
            "title": "新版子幅代码与每边等分数",
            "children": [
              {
                "title": "B 代表 1∶50 万，2 等分；C 代表 1∶25 万，4 等分",
                "children": []
              },
              {
                "title": "D 代表 1∶10 万，12 等分；E 代表 1∶5 万，24 等分",
                "children": []
              },
              {
                "title": "F 代表 1∶2.5 万，48 等分；G 代表 1∶1 万，96 等分",
                "children": []
              },
              {
                "title": "H 代表 1∶5000，192 等分",
                "children": []
              }
            ]
          },
          {
            "title": "由经纬度求子幅",
            "children": [
              {
                "title": "母幅行列号 + 比例尺代码 + 三位行号 + 三位列号",
                "children": []
              },
              {
                "title": "行从北向南，列从西向东，先求母幅北界与西界",
                "children": []
              },
              {
                "title": "非边界点行号 = ⌊距北界纬差/子幅纬差⌋+1",
                "children": []
              },
              {
                "title": "非边界点列号 = ⌊距西界经差/子幅经差⌋+1",
                "children": []
              }
            ]
          },
          {
            "title": "自测  徐州附近 117°11′E、34°16′N 的 1∶5 万新图号？",
            "children": [
              {
                "title": "母幅 I50，范围 114°–120°E、32°–36°N",
                "children": []
              },
              {
                "title": "E 级每幅经差 15′、纬差 10′",
                "children": []
              },
              {
                "title": "距北界 104′ → 011 行，距西界 191′ → 013 列",
                "children": []
              },
              {
                "title": "合并为 I50E011013。不要把高斯带号填入母幅列号",
                "children": []
              }
            ]
          },
          {
            "title": "旧制与大比例尺",
            "children": [
              {
                "title": "旧制如 I-49-118-B，按层级递分，字母意义与新制不同",
                "children": []
              },
              {
                "title": "工程矩形分幅可用西南角坐标公里数编号，核对先后顺序与单位",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "8.4  地图评价  ·  p.314",
        "children": [
          {
            "title": "评价指标",
            "children": [
              {
                "title": "数学精度与地理正确性，内容完整性与现势性",
                "children": []
              },
              {
                "title": "符号清晰性、图面协调性、用途适合性和技术质量",
                "children": []
              }
            ]
          },
          {
            "title": "自测  邻幅道路接不上，优先查什么？",
            "children": [
              {
                "title": "先核坐标基准、投影、比例尺和接边位置，再查资料年代、取舍与移位",
                "children": []
              }
            ]
          }
        ]
      },
      {
        "title": "8.5  地图的复制与出版  ·  p.316",
        "children": [
          {
            "title": "复制方式",
            "children": [
              {
                "title": "印刷关注分色、制版、套印及打样，非印刷输出可用喷墨绘图等",
                "children": []
              }
            ]
          },
          {
            "title": "出版检查",
            "children": [
              {
                "title": "校核图名、图例、比例尺、注记、数据来源和版本",
                "children": []
              },
              {
                "title": "核查边界表达、审校手续与成品质量，归档最终版本",
                "children": []
              }
            ]
          }
        ]
      }
    ]
  }
];
