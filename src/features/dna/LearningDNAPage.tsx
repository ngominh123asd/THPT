import { motion } from "framer-motion";
import { Dna } from "lucide-react";
import { useAppState, useMode } from "../../context/AppState";
import { GrowthTimeline } from "./GrowthTimeline";
import { HabitHeatmap } from "./HabitHeatmap";
import { KnowledgeTree } from "./KnowledgeTree";
import { LearningEvolution } from "./LearningEvolution";
import { LearningStyleRadar } from "./LearningStyleRadar";
import { Section } from "./Section";
import { StrengthProfile } from "./StrengthProfile";

export function LearningDNAPage() {
  useMode("dna");
  const { learner } = useAppState();
  const top = [...learner.traits].sort((a, b) => b.value - a.value).slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <span className="flex items-center gap-2 text-xs tracking-[0.3em] text-primary uppercase">
          <Dna className="size-4" /> Hồ sơ học tập
        </span>
        <h1 className="font-display mt-4 text-4xl md:text-5xl">
          Learning DNA của {learner.name}
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Bạn học tốt nhất bằng <span className="text-foreground">{top[0].label.toLowerCase()}</span> và{" "}
          <span className="text-foreground">{top[1].label.toLowerCase()}</span>. Đây không phải bảng thống kê —
          đây là chân dung cách bạn tư duy và tiến bộ.
        </p>
      </motion.header>

      <div className="space-y-8">
        <Section
          title="Phong cách học tập"
          subtitle="Bảy chiều tạo nên cách bạn tiếp nhận kiến thức."
        >
          <LearningStyleRadar traits={learner.traits} />
        </Section>

        <Section title="Bản đồ năng lực" subtitle="Mức độ thành thạo từng môn và xu hướng tháng này.">
          <StrengthProfile subjects={learner.subjects} />
        </Section>

        <Section
          title="Cây kiến thức"
          subtitle="Mỗi nhánh là một chương. Nhánh sáng là đã thành thạo, nhánh mờ cần được chăm sóc."
        >
          <KnowledgeTree subjects={learner.subjects} />
        </Section>

        <Section title="Hành trình tiến bộ" subtitle="12 tháng qua, cùng các mốc đáng nhớ và kỳ thi thử.">
          <GrowthTimeline data={learner.timeline} />
        </Section>

        <Section title="Nhịp học tập" subtitle="Một năm thói quen của bạn, mỗi ô là một ngày.">
          <HabitHeatmap days={learner.days} />
        </Section>

        <Section title="Bạn của hôm nay vs 30 ngày trước" subtitle="Sự thay đổi mà bạn có thể nhìn thấy.">
          <LearningEvolution metrics={learner.evolution} />
        </Section>
      </div>
    </div>
  );
}
