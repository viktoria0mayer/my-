// React-компонент пригласительного
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Heart, ArrowRight, ArrowLeft } from "lucide-react";

export default function App() {
  const [page, setPage] = useState(1);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <AnimatePresence mode="wait">
        {page === 1 && (
          <motion.div
            key="page1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center"
          >
            <div className="max-w-2xl w-full shadow-xl rounded-2xl overflow-hidden border p-6 text-center">
              <motion.h1
                className="text-4xl font-serif mb-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Viktoriia & Volodymyr
              </motion.h1>

              <Heart className="mx-auto text-green-600 w-8 h-8 my-2" />

              <p className="italic text-lg text-gray-700 mb-4">
                Дорогие и любимые! С радостью приглашаем вас разделить с нами радостный день нашего бракосочетания.
              </p>

              <p className="text-xl font-medium text-gray-900 mb-2">3 Октября 2025</p>
              <p className="text-lg mb-2">16:00</p>
              <p className="text-gray-700 mb-6">Herrenhain 1, Wissen</p>

              <p className="text-sm text-gray-500 mb-6">
                Есть события, которые остаются в памяти всю жизнь. <br />
                И есть люди, с которыми хочется их разделить.
              </p>

              <div className="flex justify-center gap-4">
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLScb5nwRPXXjtAPwbOcCisLUJqYqZa5RCBvuG2WwE7kAYG_EzQ/viewform?usp=dialog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl shadow-lg"
                >
                  Подтвердить участие
                </a>
                <button
                  onClick={() => setPage(2)}
                  className="border px-4 py-2 rounded-xl flex items-center gap-2"
                >
                  Пожелания <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {page === 2 && (
          <motion.div
            key="page2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="w-full flex justify-center"
          >
            <div className="max-w-2xl w-full shadow-xl rounded-2xl overflow-hidden border p-6 text-center">
              <motion.h2
                className="text-2xl font-serif mb-4"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Этот замечательный день мы хотим провести с вами, нашими самыми дорогими людьми!
              </motion.h2>

              <p className="text-gray-700 mb-4">У нас есть несколько пожеланий.</p>

              <p className="text-gray-600 mb-4">
                Нам бы хотелось сделать этот день добрым, уютным и красивым семейным праздником, поэтому мы просим вас воздержаться от криков "Горько". Для нас поцелуй — знак выражения чувств, он не может быть по заказу.
              </p>

              <p className="text-gray-600 mb-6">
                Мы старались сделать праздник красивым и будем рады, если вы поддержите цветовую гамму нашей свадьбы.
              </p>

              <div className="flex gap-3 justify-center mb-6">
                <div className="w-10 h-10 rounded-full bg-green-700 border" />
                <div className="w-10 h-10 rounded-full bg-amber-200 border" />
                <div className="w-10 h-10 rounded-full bg-black border" />
                <div className="w-10 h-10 rounded-full bg-white border" />
                <div className="w-10 h-10 rounded-full bg-amber-900 border" />
              </div>

              <button
                onClick={() => setPage(1)}
                className="border px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <ArrowLeft size={16} /> Назад
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
