(() => {
  const tiers = {
    free: {
      label: "Free Snapshot",
      badge: "FREE",
      steps: [
        {
          title: "Entity Verified",
          summary: "We confirm the hotel entity using name, address, and phone from the official site.",
          confidence: "High",
          evidence: [
            "Official site contact page lists full address",
            "Phone number matches main listing",
            "Brand name consistent across primary pages"
          ],
          boss: "We are verified as one entity; this is the baseline for AI citations.",
          meta: "Sources: official site only"
        },
        {
          title: "Policy Coverage Lite",
          summary: "We flag missing or unclear policies that force AI to rely on OTAs.",
          confidence: "Medium",
          evidence: [
            "Check-in/out not centralized",
            "Pet policy missing or scattered",
            "Parking terms lack fee unit clarity"
          ],
          boss: "Policy coverage is thin, so AI will hedge and cite OTAs instead of us.",
          meta: "Confidence: Medium (site coverage only)"
        },
        {
          title: "Offer vs Visibility Snapshot",
          summary: "We map 12 demand clusters using official-site evidence and highlight blind spots.",
          confidence: "Medium",
          evidence: [
            "Strong rooms/heritage signal",
            "Weak visibility for couples and MICE",
            "Dining present but not framed as destination"
          ],
          boss: "We have strong offers, but AI cannot see them clearly yet.",
          meta: "Score based on official-site signals"
        },
        {
          title: "One-Move Recommendation",
          summary: "A single fix with a clear Definition of Done — no promises, just a concrete next step.",
          confidence: "High",
          evidence: [
            "Create a centralized Facts & Policies page",
            "Add FAQ schema for top 6 policies",
            "Link from rooms, booking, and contact pages"
          ],
          boss: "One focused fix can reduce AI hesitation immediately.",
          meta: "Definition of Done included"
        }
      ]
    },
    lite: {
      label: "Paid Diagnostic Lite",
      badge: "PAID",
      steps: [
        {
          title: "Trust Gap Top-3",
          summary: "We compare official site vs one major OTA to surface contradictions.",
          confidence: "High",
          evidence: [
            "Parking fee unit differs",
            "Pet policy conflicts",
            "Check-in window inconsistent"
          ],
          boss: "Three direct contradictions block confident AI recommendations.",
          meta: "Sources: official site + one OTA"
        },
        {
          title: "AI Cost-to-Trust",
          summary: "We explain how many steps AI needs to answer key policies with confidence.",
          confidence: "Medium",
          evidence: [
            "Policies scattered across 4 pages",
            "No single source of truth",
            "No schema for policy Q&A"
          ],
          boss: "AI needs too many hops to trust the official domain.",
          meta: "Confidence: Medium (limited external anchors)"
        },
        {
          title: "Opportunity Map",
          summary: "Top 3 demand clusters where offer is strong but visibility is weak.",
          confidence: "Medium",
          evidence: [
            "MICE offer strong, visibility low",
            "Couples positioning unclear",
            "Wellness signal inconsistent"
          ],
          boss: "We can prioritize three revenue clusters without guessing.",
          meta: "Evidence-based cluster gaps"
        }
      ]
    },
    full: {
      label: "Full Audit",
      badge: "FULL",
      steps: [
        {
          title: "Contradiction Backlog",
          summary: "A prioritized list of contradictions with owner and fix action.",
          confidence: "High",
          evidence: [
            "Site vs OTA conflicts logged",
            "Severity assigned",
            "Definition of Done included"
          ],
          boss: "We now have an owned backlog that unblocks AI trust.",
          meta: "Owner-ready remediation list"
        },
        {
          title: "90-Day Growth Plan",
          summary: "A staged plan across content, technical fixes, and OTA alignment.",
          confidence: "High",
          evidence: [
            "Quick wins + policy hub",
            "Cluster landing pages",
            "Review strategy guidance"
          ],
          boss: "There is a clear plan for the next 90 days.",
          meta: "No outcome promises — just deliverables"
        },
        {
          title: "Measurement Framework",
          summary: "AI visibility funnel KPIs and how to measure progress.",
          confidence: "Medium",
          evidence: [
            "Mention rate for cluster queries",
            "Official citation rate",
            "Contradiction index"
          ],
          boss: "We can measure progress without guessing.",
          meta: "Requires analytics/GBP access"
        }
      ]
    }
  };

  const tierButtons = Array.from(document.querySelectorAll(".tier-btn"));
  const stepList = document.getElementById("stepList");
  const progressBar = document.getElementById("progressBar");

  const cardBadge = document.getElementById("cardBadge");
  const cardConfidence = document.getElementById("cardConfidence");
  const cardTitle = document.getElementById("cardTitle");
  const cardSummary = document.getElementById("cardSummary");
  const cardEvidence = document.getElementById("cardEvidence");
  const cardBoss = document.getElementById("cardBoss");
  const cardMeta = document.getElementById("cardMeta");
  const copyBoss = document.getElementById("copyBoss");

  let activeTier = "free";
  let activeIndex = 0;
  let autoTimer = null;

  function setActiveTier(tierKey) {
    activeTier = tierKey;
    activeIndex = 0;
    tierButtons.forEach(btn => {
      const isActive = btn.dataset.tier === tierKey;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    renderSteps();
    renderCard();
    resetAuto();
  }

  function renderSteps() {
    const data = tiers[activeTier];
    if (!data) return;

    stepList.innerHTML = "";
    data.steps.forEach((step, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step-btn" + (index === activeIndex ? " is-active" : "");
      btn.innerHTML = `
        <span>${step.title}</span>
        <span class="step-btn__meta">${index + 1} / ${data.steps.length}</span>
      `;
      btn.addEventListener("click", () => {
        activeIndex = index;
        renderSteps();
        renderCard();
        resetAuto();
      });
      stepList.appendChild(btn);
    });

    const progress = ((activeIndex + 1) / data.steps.length) * 100;
    progressBar.style.width = `${progress}%`;
  }

  function renderCard() {
    const data = tiers[activeTier];
    if (!data) return;
    const step = data.steps[activeIndex];
    if (!step) return;

    cardBadge.textContent = data.badge;
    cardConfidence.textContent = `Confidence: ${step.confidence}`;
    cardTitle.textContent = step.title;
    cardSummary.textContent = step.summary;
    cardEvidence.innerHTML = "";
    step.evidence.forEach(item => {
      const li = document.createElement("li");
      li.textContent = item;
      cardEvidence.appendChild(li);
    });
    cardBoss.textContent = step.boss;
    cardMeta.textContent = step.meta;
  }

  function resetAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      const data = tiers[activeTier];
      if (!data) return;
      activeIndex = (activeIndex + 1) % data.steps.length;
      renderSteps();
      renderCard();
    }, 5500);
  }

  copyBoss.addEventListener("click", () => {
    const text = cardBoss.textContent.trim();
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        copyBoss.textContent = "Copied";
        setTimeout(() => (copyBoss.textContent = "Copy line"), 1500);
      });
    }
  });

  tierButtons.forEach(btn => {
    btn.addEventListener("click", () => setActiveTier(btn.dataset.tier));
  });

  setActiveTier("free");

  const form = document.querySelector(".start-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = new FormData(form);
      const payload = Object.fromEntries(fields.entries());
      payload.formMode = "free_snapshot";
      payload.submittedAt = new Date().toISOString();

      const submitUrl = form.getAttribute("data-webhook") || "";
      if (submitUrl) {
        fetch(submitUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).catch(() => {});
      }
      const note = form.querySelector(".form-note");
      if (note) {
        note.textContent = "Form received. Connect your workflow to send a real run.";
      } else {
        const p = document.createElement("p");
        p.className = "muted small form-note";
        p.textContent = "Form received. Connect your workflow to send a real run.";
        form.appendChild(p);
      }
    });
  }

  const revealTargets = Array.from(document.querySelectorAll(".section, .card, .upgrade-card, .preview-card, .preview-steps"));
  revealTargets.forEach(el => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-visible"));
  }
})();
