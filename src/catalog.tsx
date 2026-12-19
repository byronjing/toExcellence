import { go, type Home } from "./api";

const unlisted = new Set([
  "garden-art",
  "innovation-entrepreneurship-zyc",
  "entrepreneurship-law",
]);

export function isUnlisted(bank: string) {
  return unlisted.has(bank);
}

// Keep saved records and favorites intact for future relisting.
export function listedHome(home: Home): Home {
  return {
    ...home,
    banks: home.banks.filter(b => !isUnlisted(b.id)),
    plans: home.plans.filter(p => !isUnlisted(p.bank)),
    mistakes: home.mistakes.filter(m => !isUnlisted(m.bank)),
    history: home.history.filter(s => !isUnlisted(s.bank)),
  };
}

export function UnlistedCourse() {
  return <section className="panel">
    <h2>该课程已下架</h2>
    <button className="primary" onClick={() => go("")}>返回首页</button>
  </section>;
}
