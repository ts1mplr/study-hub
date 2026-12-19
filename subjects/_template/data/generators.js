window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};

window.STUDY_HUB_TEMPLATE_DATA.generators = [
  {
    id: "tpl_gen_001",
    chapter: 1,
    topic: "Số tổ hợp n bit (đổi số)",
    generate: function () {
      const n = 4 + Math.floor(Math.random() * 7); // 4..10
      const ans = Math.pow(2, n);
      return {
        id: "tpl_gen_001",
        chapter: 1,
        topic: "Số tổ hợp n bit (đổi số)",
        source: "Template · Generator động",
        type: "gen",
        inputType: "sa",
        q: `Một thanh ghi nhị phân gồm $n = ${n}$ bit không dấu có thể biểu diễn tối đa bao nhiêu giá trị nguyên phân biệt?`,
        ans: ans,
        tol: 0.001,
        unit: "giá trị",
        disp: `${ans} giá trị`,
        hint: "Dùng công thức $2^n$.",
        exp: `Với $n = ${n}$ bit: $$2^{${n}} = ${ans}\\text{ (tu }0\\text{ den }${ans - 1}\\text{)}$$`
      };
    }
  }
];
