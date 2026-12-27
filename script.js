(() => {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");
  const footerPrintBtn = document.getElementById("footer-print-btn");
  const toastEl = document.getElementById("toast");

  // 1. Two-state dark mode toggle following modern-web-guidance
  const getSystemScheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const getStoredScheme = () => {
    try {
      return localStorage.getItem("color-scheme");
    } catch (_) {
      return null;
    }
  };

  const applyMeta = (value) => {
    if (meta) meta.content = value ?? "light dark";
  };

  themeToggle?.addEventListener("click", () => {
    const system = getSystemScheme();
    const currentRendered = getStoredScheme() ?? system;
    const target = currentRendered === "dark" ? "light" : "dark";

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        applyMeta("light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        applyMeta(target);
      }
    } catch (_) {
      applyMeta(target);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyMeta(event.newValue ?? "light dark");
    }
  });

  // 2. Print / PDF export
  const handlePrint = () => window.print();
  printBtn?.addEventListener("click", handlePrint);
  footerPrintBtn?.addEventListener("click", handlePrint);

  // 3. Copy to clipboard with toast
  let toastTimer;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "内容";
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
        showToast(`已复制${label}：${value}`);
      } catch (_) {
        showToast(`请手动复制${label}：${value}`);
      }
    });
  });

  // 4. Interactive AI workflow tabs
  const workflowData = [
    {
      title: "选题调研与提示词公式反推",
      desc: "拆解爆款内容结构，沉淀可复用的内容公式与提示词反推方法，为后续稳定日更建立标准输入模板。",
      tags: ["爆款结构拆解", "提示词公式沉淀", "标准脚本模板"],
    },
    {
      title: "多工具协同：文生图 / 图生视频",
      desc: "熟练协同 Gemini、豆包、Veo、Google Flow 等工具，覆盖文案生成、文生图、图生视频全环节，并建立额度管理方法。",
      tags: ["Gemini / 豆包", "Veo / Google Flow", "多工具协同与额度管理"],
    },
    {
      title: "逐帧质检与剪辑包装 SOP",
      desc: "制定生成质量验收标准（真实感、动作完整性、逐帧检查），结合剪辑包装与视听节奏打磨，保证出片稳定性。",
      tags: ["真实感验收", "动作完整性", "逐帧质检 SOP"],
    },
    {
      title: "三平台分发与对照实验复盘",
      desc: "小红书 / 抖音 / 快手三平台同步日更（累计 60 余期）；设计 14 天 A/B 对照实验与 30 天内容运营实验，以数据台账驱动迭代。",
      tags: ["14 天 A/B 对照", "30 天内容实验", "数据台账驱动迭代"],
    },
  ];

  const wfTabs = document.querySelectorAll(".workflow-tab");
  const wfTitle = document.getElementById("wf-title");
  const wfDesc = document.getElementById("wf-desc");
  const wfTags = document.getElementById("wf-tags");

  wfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.getAttribute("data-step"));
      const item = workflowData[idx];
      if (!item) return;

      wfTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      if (wfTitle) wfTitle.textContent = item.title;
      if (wfDesc) wfDesc.textContent = item.desc;
      if (wfTags) {
        wfTags.replaceChildren(
          ...item.tags.map((text) => {
            const li = document.createElement("li");
            li.textContent = text;
            return li;
          })
        );
      }
    });
  });

  // 5. Experience filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const expCards = document.querySelectorAll(".exp-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      expCards.forEach((card) => {
        if (filter === "all") {
          card.hidden = false;
          return;
        }
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        card.hidden = !cats.includes(filter);
      });
    });
  });

  // 6. Native Modal Dialogs (WeChat QR & Portfolio Case Details)
  const wechatDialog = document.getElementById("wechat-dialog");
  const openWechatBtn = document.getElementById("open-wechat-btn");
  const footerWechatBtn = document.getElementById("footer-wechat-btn");
  const wechatQrImg = document.getElementById("wechat-qr-img");
  const wechatQrPlaceholder = document.getElementById("wechat-qr-placeholder");

  if (wechatQrImg && wechatQrPlaceholder) {
    wechatQrImg.addEventListener("load", () => {
      wechatQrImg.hidden = false;
      wechatQrPlaceholder.hidden = true;
    });
    wechatQrImg.addEventListener("error", () => {
      wechatQrImg.hidden = true;
      wechatQrPlaceholder.hidden = false;
    });
  }

  const openWechat = () => wechatDialog?.showModal();
  openWechatBtn?.addEventListener("click", openWechat);
  footerWechatBtn?.addEventListener("click", openWechat);

  const caseData = [
    {
      badge: "AI 图生视频 · 提示词实测",
      title: "AI 视觉叙事与提示词实测｜机械艺伎 / 玻璃草莓 / JSON 家具",
      summary: "来自《AI 自媒体工作室》真实生产库记录：围绕超现实机械/人体结合、物体生命化与 JSON 时间线指令，跑通“选题→生成→质检→跨平台同源分发”闭环。",
      steps: [
        "《机械艺伎复刻（外卡）》：首帧锚定主体与质感，控制机械展开节奏与眼神落点，作为小红书视觉系列高辨识度样本。",
        "《玻璃草莓提示词实测（14.6 秒 v4）》：对比两版提示词（果冻感+噪音底 vs 玻璃外壳+果冻内里+Veo 原生落板声），无黑卡全程叠字，在 YouTube Shorts 与抖音同步发布。",
        "《一个纸箱拼出一整间房（JSON 指令）》：用“时间线逐秒交代 + 元素清单锁内容 + 负面清单去杂物”实现 10 秒一镜到底免剪辑生成，小红书与 YouTube 同源分发。",
      ],
      result: "累计沉淀 60 余期实战样本与可复用提示词公式库，形成“先齐图、后动视频”与“真实感/动作完整性”逐帧质检标准。",
    },
    {
      badge: "14 天 A/B 对照实验",
      title: "小红书 × 抖音｜14 天内容优化对照实验（11-14 至 11-27）",
      summary: "双平台同步对照：验证小红书“视觉短视频 vs 知识卡”表现差异，以及抖音“前 2 秒开头与剪辑节奏”对跳出率与完播率的影响。",
      steps: [
        "变量控制与配对发布：小红书每日 1 条 AI 视觉短视频，首帧直接呈现最强主体与变化；抖音聚焦 15 秒内强钩子，交替测试两种开头，每次仅改变单一变量。",
        "真实数据台账（11-16 至 11-20 阶段样本）：小红书 5 条阅读量 171 / 361 / 165 / 398 / 310（中位数 310），合计赞藏 150，6 天新增粉丝 +52。",
        "严格统计纪律：内部观察目标设定为抖音 2 秒跳出率 <22%、5 秒完播率 >60%；样本不足时不臆断限流，明确标注数据缺口与统计口径。",
      ],
      result: "建立不靠猜、不造假的实验复盘机制，用第 7 天阶段检查与第 14 天双判据结论指导下一周期内容配比。",
    },
    {
      badge: "零 Flow 工业化出片 SOP × 电商增长",
      title: "算力三级路由与电商增长｜降本增效闭环",
      summary: "将 AI 内容生产的“成本失控与抽卡返工”痛点工程化解决，同时结合清香型白酒电商实战与 5 人团队统筹，验证内容对 GMV 与复购的商业拉动。",
      steps: [
        "算力三级路由（L1/L2/L3）：60%–70% 镜头采用 L1 高清静图推拉运镜（0 额度、零畸变）；20%–30% 物理动态镜头走 L2 Gemini 图生视频；L3 Flow 仅限前 3 秒钩子且单条 ≤30 点熔断。",
        "母图锚定 + 异步两步轻签核：先出 1 张母图再垫图衍生分镜，未确认分镜拼图前严禁生成视频，把人工操作时间压至每天 5 分钟内。",
        "清香型白酒商业增长（裕后泉）：统筹 5 人全建制团队（拍摄、剪辑、编导、设计、运营客服）与抖音/天猫/拼多多投放，实现拼多多 4 个月 GMV 破 306 万（11 月 121 万，环比 +207%），PDD 老客占比 1.78%→29.94%，天猫复购率 32%+。",
      ],
      result: "既能单人以极低算力成本跑通 AI 日更工业化流水线，也能统筹多平台品牌传播与电商 GMV 确定性增长。",
    },
    {
      badge: "AI 剧情叙事 · 人物与情绪控制",
      title: "人物剧情叙事｜强冲突开场与微动作质检",
      summary: "将传统短视频编导的“前 2 秒情绪冲突 + 人物关系张力”注入 AI 视频生成，突破纯视觉炫技，验证 AI 在生活剧情与微短剧赛道的可看性。",
      steps: [
        "前 2 秒钩子设计：开场即切入人物关系冲突与情绪爆点，杜绝空镜铺垫，拉低抖音前 2 秒跳出率。",
        "人物神态与一致性控制：通过母图锚定人物面部特征与服装环境，逐帧核查口型、手部与肢体动作自然度。",
        "声画节奏包装：结合剪辑节奏与环境音效，提升完播率与评论区互动讨论度。",
      ],
      result: "实现“生活化强剧情 + AI 低成本生成”结合，可用于品牌故事短剧、情感共鸣种草及信息流原生素材。",
    },
  ];

  const caseDialog = document.getElementById("case-dialog");
  const caseBadge = document.getElementById("case-dialog-badge");
  const caseTitle = document.getElementById("case-dialog-title");
  const caseSummary = document.getElementById("case-dialog-summary");
  const caseSteps = document.getElementById("case-dialog-steps");
  const caseResult = document.getElementById("case-dialog-result");

  document.querySelectorAll(".portfolio-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-case"));
      const item = caseData[idx];
      if (!item || !caseDialog) return;

      if (caseBadge) caseBadge.textContent = item.badge;
      if (caseTitle) caseTitle.textContent = item.title;
      if (caseSummary) caseSummary.textContent = item.summary;
      if (caseResult) caseResult.textContent = item.result;
      if (caseSteps) {
        caseSteps.replaceChildren(
          ...item.steps.map((text) => {
            const li = document.createElement("li");
            li.textContent = text;
            return li;
          })
        );
      }

      caseDialog.showModal();
    });
  });

  // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    }
  }
})();
