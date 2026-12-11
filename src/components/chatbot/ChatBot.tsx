import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsChatDotsFill } from "react-icons/bs";
import { ChatWindow } from "./ChatWindow";
import { BOT_GREETING, CHAT_QA } from "../../constants/chatbotData";
import type { ChatQA } from "../../constants/chatbotData";
import type { Message } from "./ChatWindow";

const fabVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 22, delay: 0.8 },
  },
};

const windowVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 16,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 12,
    transition: { duration: 0.15 },
  },
};

const initialMessages: Message[] = [
  { id: "greeting", text: BOT_GREETING, sender: "bot" },
];

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [askedIds, setAskedIds] = useState<Set<string>>(new Set());
  const [isTyping, setIsTyping] = useState(false);

  const handleOpen = useCallback(() => setIsOpen(true), []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setMessages(initialMessages);
    setAskedIds(new Set());
    setIsTyping(false);
  }, []);

  useEffect(() => {
    window.addEventListener("open-chatbot", handleOpen);
    return () => window.removeEventListener("open-chatbot", handleOpen);
  }, [handleOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose]);

  const handleSelectQuestion = useCallback((qa: ChatQA) => {
    setMessages((prev) => [
      ...prev,
      { id: `user-${qa.id}`, text: qa.question, sender: "user" },
    ]);
    setAskedIds((prev) => new Set(prev).add(qa.id));
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `bot-${qa.id}`, text: qa.answer, sender: "bot" },
      ]);
    }, 350);
  }, []);

  const availableQuestions = CHAT_QA.filter((qa) => !askedIds.has(qa.id));

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={windowVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-label="Portfolio assistant chat"
            className="fixed bottom-20 right-4 sm:right-6 z-40 h-[28rem] sm:h-[31rem] w-[calc(100vw-2rem)] sm:w-96 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
            style={{ transformOrigin: "bottom right" }}
          >
            <ChatWindow
              messages={messages}
              isTyping={isTyping}
              availableQuestions={availableQuestions}
              onSelectQuestion={handleSelectQuestion}
              onClose={handleClose}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        variants={fabVariants}
        initial="hidden"
        animate="visible"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={isOpen ? handleClose : handleOpen}
        className="fixed bottom-5 right-4 sm:right-6 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 p-3.5 text-white shadow-lg transition-shadow hover:shadow-xl cursor-pointer"
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
      >
        <BsChatDotsFill size={22} aria-hidden="true" />
      </motion.button>
    </>
  );
};

export default ChatBot;
