const toneClasses = {
  cyan: "text-electric",
  yellow: "text-warning",
  red: "text-action"
};

function SkillCard({ title, icon: Icon, tone = "cyan", delay = "" }) {
  return (
    <article className={`comic-card animate-rise group ${delay}`}>
      <Icon className={`mx-auto ${toneClasses[tone]}`} size={38} strokeWidth={2.5} />
      <h3 className="mt-4 font-display text-xl font-black uppercase text-paper">{title}</h3>
    </article>
  );
}

export default SkillCard;
