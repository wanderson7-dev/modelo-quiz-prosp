"use client";

import BalanceModal from "@/components/balance-modal";
import WithdrawModal from "@/components/withdraw-modal";
import { useLayer } from "@/context/layer-provider";
import MichaelQuiz from "@/components/pages/black/michael/quiz";
import MichaelVideo from "@/components/pages/black/michael/video";

export default function Page() {

  // IMPORT CONTEXT DATA
  const { balanceModal, withdrawModal, content, page } = useLayer();

  // ROUTES VARIATIONS
  // Pages 0-3 are the Archangel Michael quiz (gate, name, vow, 20 questions, loading);
  // it jumps straight to page 4 (the VSL) when the loading finishes.
  const routes: Record<string, Record<number, React.ReactNode>> = {
    "michael": {
      0: <MichaelQuiz />,
      1: <MichaelQuiz />,
      2: <MichaelQuiz />,
      3: <MichaelQuiz />,
      4: <MichaelVideo />,
    },
  };

  const pageContent = routes[content]?.[page] || null;

  return (
    <div className="flex flex-auto justify-center w-full max-w-3xl gap-5 px-5 py-5">
      {pageContent}
      {balanceModal && <BalanceModal />}
      {withdrawModal && <WithdrawModal />}
    </div>
  );

};
