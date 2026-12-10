// const reactHooks = [
//   {
//     id: "useState",
//     name: "useState",
//     description: "Барои нигоҳдорӣ ва тағйир додани state-и компонент истифода мешавад.",
//     explanation: "useState яке аз Hook-ҳои асосии React мебошад. Он ба component имкон медиҳад, ки маълумоти тағйирёбандаро нигоҳ дорад ва ҳангоми тағйир ёфтани он component аз нав render шавад.",
//     syntax: "const [state, setState] = useState(initialValue);",
//     example: "const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(count + 1)}>\n  {count}\n</button>",
//     video: "https://www.youtube.com/embed/4Ot7nZzo2Wc"
//   },
//   {
//     id: "useEffect",
//     name: "useEffect",
//     description: "Барои иҷро кардани side effect-ҳо дар component истифода мешавад.",
//     explanation: "useEffect барои корҳое истифода мешавад, ки берун аз rendering-и оддии component иҷро мешаванд, масалан гирифтани маълумот аз API, тағйир додани document title ё кор бо event listener.",
//     syntax: "useEffect(() => {\n  // effect\n}, [dependencies]);",
//     example: "useEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);",
//     video: "https://www.youtube.com/embed/4Ot7nZzo2Wc"
//   },
//   {
//     id: "useContext",
//     name: "useContext",
//     description: "Барои гирифтани маълумот аз React Context истифода мешавад.",
//     explanation: "useContext имкон медиҳад, ки component маълумотро аз Context мустақиман гирад, бе он ки props-ро аз якчанд component пай дар пай гузаронем.",
//     syntax: "const value = useContext(MyContext);",
//     example: "const ThemeContext = createContext('light');\n\nconst theme = useContext(ThemeContext);",
//     video: "https://www.youtube.com/embed/4Ot7nZzo2Wc"
//   },
//   {
//     id: "useRef",
//     name: "useRef",
//     description: "Барои нигоҳ доштани reference ё арзише, ки render-и навро ба вуҷуд намеорад, истифода мешавад.",
//     explanation: "useRef метавонад ба DOM element ишора кунад ё арзиши mutable-ро байни render-ҳо нигоҳ дорад.",
//     syntax: "const ref = useRef(initialValue);",
//     example: "const inputRef = useRef(null);\n\n<input ref={inputRef} />\n\n<button onClick={() => inputRef.current.focus()}>\n  Focus\n</button>",
//     video: "https://www.youtube.com/embed/V4OYCYvKXGM"
//   },
//   {
//     id: "useMemo",
//     name: "useMemo",
//     description: "Барои memoization-и натиҷаи ҳисоб истифода мешавад.",
//     explanation: "useMemo натиҷаи як ҳисобро нигоҳ медорад ва онро танҳо вақте аз нав ҳисоб мекунад, ки dependency-ҳои муайяншуда тағйир ёбанд.",
//     syntax: "const value = useMemo(() => calculation, [dependencies]);",
//     example: "const total = useMemo(() => {\n  return products.reduce((sum, product) => sum + product.price, 0);\n}, [products]);",
//     video: "https://www.youtube.com/embed/V4OYCYvKXGM"
//   },
//   {
//     id: "useCallback",
//     name: "useCallback",
//     description: "Барои нигоҳ доштани reference-и function истифода мешавад.",
//     explanation: "useCallback function-ро memoize мекунад, то ҳангоми render-ҳои нав ҳамон function reference нигоҳ дошта шавад, агар dependency-ҳои он тағйир наёфта бошанд.",
//     syntax: "const functionName = useCallback(() => {\n  // code\n}, [dependencies]);",
//     example: "const handleClick = useCallback(() => {\n  console.log('Clicked');\n}, []);",
//     video: "https://www.youtube.com/embed/V4OYCYvKXGM"
//   },
//   {
//     id: "useReducer",
//     name: "useReducer",
//     description: "Барои идора кардани state-и мураккаб истифода мешавад.",
//     explanation: "useReducer вақте муфид аст, ки state якчанд ҳолат ё action дошта бошад. Он state ва dispatch function медиҳад.",
//     syntax: "const [state, dispatch] = useReducer(reducer, initialState);",
//     example: "const reducer = (state, action) => {\n  if (action.type === 'increment') {\n    return { count: state.count + 1 };\n  }\n  return state;\n};\n\nconst [state, dispatch] = useReducer(reducer, { count: 0 });"
//   },
//   {
//     id: "useLayoutEffect",
//     name: "useLayoutEffect",
//     description: "Барои иҷро кардани effect пеш аз рангкунии browser истифода мешавад.",
//     explanation: "useLayoutEffect ба useEffect монанд аст, аммо effect-и он пеш аз он ки browser тағйироти DOM-ро ба экран нишон диҳад, иҷро мешавад.",
//     syntax: "useLayoutEffect(() => {\n  // code\n}, [dependencies]);",
//     example: "useLayoutEffect(() => {\n  const height = elementRef.current?.offsetHeight;\n  console.log(height);\n}, []);",
//     video: "https://www.youtube.com/embed/V4OYCYvKXGM"
//   },
//   {
//     id: "useId",
//     name: "useId",
//     description: "Барои сохтани ID-и уникалӣ дар React истифода мешавад.",
//     explanation: "useId барои сохтани ID-ҳои устувор ва уникалӣ, махсусан барои пайваст кардани label ва input ё дигар accessibility attributes истифода мешавад.",
//     syntax: "const id = useId();",
//     example: "const id = useId();\n\n<label htmlFor={id}>Ном</label>\n<input id={id} />"
//   },
//   {
//     id: "useImperativeHandle",
//     name: "useImperativeHandle",
//     description: "Имкон медиҳад, ки component муайян кунад чӣ API тавассути ref дастрас бошад.",
//     explanation: "useImperativeHandle асосан ҳангоми кор бо ref истифода мешавад ва ба component имкон медиҳад, ки танҳо метод ё арзишҳои лозимиро ба component-и беруна пешниҳод кунад.",
//     syntax: "useImperativeHandle(ref, () => ({\n  method() {}\n}));",
//     example: "useImperativeHandle(ref, () => ({\n  focus() {\n    inputRef.current.focus();\n  }\n}));"
//   },
//   {
//     id: "useDebugValue",
//     name: "useDebugValue",
//     description: "Барои нишон додани маълумоти иловагӣ дар React DevTools истифода мешавад.",
//     explanation: "useDebugValue асосан барои custom Hook-ҳо истифода мешавад, то developer дар React DevTools ҳолати Hook-ро осонтар бинад.",
//     syntax: "useDebugValue(value);",
//     example: "function useOnlineStatus(isOnline) {\n  useDebugValue(isOnline ? 'Online' : 'Offline');\n  return isOnline;\n}"
//   },
//   {
//     id: "useDeferredValue",
//     name: "useDeferredValue",
//     description: "Барои ба таъхир гузоштани навсозии як қисми UI истифода мешавад.",
//     explanation: "useDeferredValue ба React имкон медиҳад, ки арзиши навро фавран барои ҳамаи қисмҳои UI истифода набарад ва навсозии қисми камаҳамиятро баъдтар иҷро кунад.",
//     syntax: "const deferredValue = useDeferredValue(value);",
//     example: "const deferredQuery = useDeferredValue(query);\n\n<SearchResults query={deferredQuery} />"
//   },
//   {
//     id: "useTransition",
//     name: "useTransition",
//     description: "Барои ҳамчун non-blocking нишон додани баъзе навсозии UI истифода мешавад.",
//     explanation: "useTransition имкон медиҳад, ки баъзе state update-ҳо ҳамчун transition қайд карда шаванд, то interaction-и муҳимтар барои корбар responsive монад.",
//     syntax: "const [isPending, startTransition] = useTransition();",
//     example: "const [isPending, startTransition] = useTransition();\n\nstartTransition(() => {\n  setTab(nextTab);\n});"
//   },
//   {
//     id: "useSyncExternalStore",
//     name: "useSyncExternalStore",
//     description: "Барои пайваст шудан ба external store истифода мешавад.",
//     explanation: "useSyncExternalStore барои React component-ҳое мебошад, ки бояд ба state-и беруна аз React, масалан store-и махсус ё системаи subscription, пайваст шаванд.",
//     syntax: "const snapshot = useSyncExternalStore(\n  subscribe,\n  getSnapshot\n);",
//     example: "const value = useSyncExternalStore(\n  subscribe,\n  getSnapshot\n);"
//   },
//   {
//     id: "useInsertionEffect",
//     name: "useInsertionEffect",
//     description: "Барои ворид кардани CSS пеш аз дигар effect-ҳо истифода мешавад.",
//     explanation: "useInsertionEffect асосан барои library-ҳое пешбинӣ шудааст, ки CSS-ро динамикӣ ба DOM ворид мекунанд. Дар application-ҳои оддии React одатан истифодаи он зарур нест.",
//     syntax: "useInsertionEffect(() => {\n  // code\n}, [dependencies]);",
//     example: "useInsertionEffect(() => {\n  const style = document.createElement('style');\n  document.head.appendChild(style);\n}, []);"
//   }
// ];

// export default reactHooks;

const reactHooks = [
  {
    "id": "useState",
    "name": "useState",
    "description": {
      "tj": "Барои нигоҳдорӣ ва тағйир додани state-и компонент истифода мешавад.",
      "ru": "Используется для хранения и изменения state компонента.",
      "en": "Used to store and update a component's state."
    },
    "explanation": {
      "tj": "useState яке аз Hook-ҳои асосии React мебошад. Он ба component имкон медиҳад, ки маълумоти тағйирёбандаро нигоҳ дорад ва ҳангоми тағйир ёфтани он component аз нав render шавад.",
      "ru": "useState — один из основных Hook-ов React. Он позволяет компоненту хранить изменяемые данные, и при их изменении component выполняет повторный render.",
      "en": "useState is one of the main React Hooks. It lets a component store changing data, and when that data changes, the component re-renders."
    },
    "syntax": "const [state, setState] = useState(initialValue);",
    "example": "const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(count + 1)}>\n  {count}\n</button>",
    "video": "https://www.youtube.com/embed/4Ot7nZzo2Wc"
  },
  {
    "id": "useEffect",
    "name": "useEffect",
    "description": {
      "tj": "Барои иҷро кардани side effect-ҳо дар component истифода мешавад.",
      "ru": "Используется для выполнения side effect-ов в компоненте.",
      "en": "Used to run side effects in a component."
    },
    "explanation": {
      "tj": "useEffect барои корҳое истифода мешавад, ки берун аз rendering-и оддии component иҷро мешаванд, масалан гирифтани маълумот аз API, тағйир додани document title ё кор бо event listener.",
      "ru": "useEffect используется для действий, выходящих за рамки обычного rendering-а компонента, например получение данных из API, изменение document title или работа с event listener.",
      "en": "useEffect is used for work that goes beyond a component's regular rendering, such as fetching data from an API, changing the document title, or working with an event listener."
    },
    "syntax": "useEffect(() => {\n  // effect\n}, [dependencies]);",
    "example": "useEffect(() => {\n  document.title = `Count: ${count}`;\n}, [count]);",
    "video": "https://www.youtube.com/embed/4Ot7nZzo2Wc"
  },
  {
    "id": "useContext",
    "name": "useContext",
    "description": {
      "tj": "Барои гирифтани маълумот аз React Context истифода мешавад.",
      "ru": "Используется для получения данных из React Context.",
      "en": "Used to read data from a React Context."
    },
    "explanation": {
      "tj": "useContext имкон медиҳад, ки component маълумотро аз Context мустақиман гирад, бе он ки props-ро аз якчанд component пай дар пай гузаронем.",
      "ru": "useContext позволяет component получать данные из Context напрямую, без необходимости последовательно передавать props через несколько компонентов.",
      "en": "useContext lets a component read data from a Context directly, without having to pass props down through several components one by one."
    },
    "syntax": "const value = useContext(MyContext);",
    "example": "const ThemeContext = createContext('light');\n\nconst theme = useContext(ThemeContext);",
    "video": "https://www.youtube.com/embed/4Ot7nZzo2Wc"
  },
  {
    "id": "useRef",
    "name": "useRef",
    "description": {
      "tj": "Барои нигоҳ доштани reference ё арзише, ки render-и навро ба вуҷуд намеорад, истифода мешавад.",
      "ru": "Используется для хранения reference или значения, изменение которого не вызывает новый render.",
      "en": "Used to hold a reference or a value whose change does not trigger a new render."
    },
    "explanation": {
      "tj": "useRef метавонад ба DOM element ишора кунад ё арзиши mutable-ро байни render-ҳо нигоҳ дорад.",
      "ru": "useRef может указывать на DOM element или хранить mutable-значение между render-ами.",
      "en": "useRef can point to a DOM element or keep a mutable value between renders."
    },
    "syntax": "const ref = useRef(initialValue);",
    "example": "const inputRef = useRef(null);\n\n<input ref={inputRef} />\n\n<button onClick={() => inputRef.current.focus()}>\n  Focus\n</button>",
    "video": "https://www.youtube.com/embed/V4OYCYvKXGM"
  },
  {
    "id": "useMemo",
    "name": "useMemo",
    "description": {
      "tj": "Барои memoization-и натиҷаи ҳисоб истифода мешавад.",
      "ru": "Используется для memoization результата вычисления.",
      "en": "Used to memoize the result of a calculation."
    },
    "explanation": {
      "tj": "useMemo натиҷаи як ҳисобро нигоҳ медорад ва онро танҳо вақте аз нав ҳисоб мекунад, ки dependency-ҳои муайяншуда тағйир ёбанд.",
      "ru": "useMemo сохраняет результат вычисления и пересчитывает его только тогда, когда изменяются указанные dependency.",
      "en": "useMemo keeps the result of a calculation and recalculates it only when the specified dependencies change."
    },
    "syntax": "const value = useMemo(() => calculation, [dependencies]);",
    "example": "const total = useMemo(() => {\n  return products.reduce((sum, product) => sum + product.price, 0);\n}, [products]);",
    "video": "https://www.youtube.com/embed/V4OYCYvKXGM"
  },
  {
    "id": "useCallback",
    "name": "useCallback",
    "description": {
      "tj": "Барои нигоҳ доштани reference-и function истифода мешавад.",
      "ru": "Используется для сохранения reference на function.",
      "en": "Used to keep a function's reference stable."
    },
    "explanation": {
      "tj": "useCallback function-ро memoize мекунад, то ҳангоми render-ҳои нав ҳамон function reference нигоҳ дошта шавад, агар dependency-ҳои он тағйир наёфта бошанд.",
      "ru": "useCallback выполняет memoize для function, чтобы при новых render-ах сохранялся тот же function reference, если её dependency не изменились.",
      "en": "useCallback memoizes a function so that the same function reference is kept across new renders, as long as its dependencies have not changed."
    },
    "syntax": "const functionName = useCallback(() => {\n  // code\n}, [dependencies]);",
    "example": "const handleClick = useCallback(() => {\n  console.log('Clicked');\n}, []);",
    "video": "https://www.youtube.com/embed/V4OYCYvKXGM"
  },
  {
    "id": "useReducer",
    "name": "useReducer",
    "description": {
      "tj": "Барои идора кардани state-и мураккаб истифода мешавад.",
      "ru": "Используется для управления сложным state.",
      "en": "Used to manage complex state."
    },
    "explanation": {
      "tj": "useReducer вақте муфид аст, ки state якчанд ҳолат ё action дошта бошад. Он state ва dispatch function медиҳад.",
      "ru": "useReducer полезен, когда у state есть несколько состояний или action. Он возвращает state и dispatch function.",
      "en": "useReducer is useful when the state has several conditions or actions. It provides the state and a dispatch function."
    },
    "syntax": "const [state, dispatch] = useReducer(reducer, initialState);",
    "example": "const reducer = (state, action) => {\n  if (action.type === 'increment') {\n    return { count: state.count + 1 };\n  }\n  return state;\n};\n\nconst [state, dispatch] = useReducer(reducer, { count: 0 });"
  },
  {
    "id": "useLayoutEffect",
    "name": "useLayoutEffect",
    "description": {
      "tj": "Барои иҷро кардани effect пеш аз рангкунии browser истифода мешавад.",
      "ru": "Используется для выполнения effect до отрисовки браузером.",
      "en": "Used to run an effect before the browser paints."
    },
    "explanation": {
      "tj": "useLayoutEffect ба useEffect монанд аст, аммо effect-и он пеш аз он ки browser тағйироти DOM-ро ба экран нишон диҳад, иҷро мешавад.",
      "ru": "useLayoutEffect похож на useEffect, но его effect выполняется до того, как browser покажет изменения DOM на экране.",
      "en": "useLayoutEffect is similar to useEffect, but its effect runs before the browser shows the DOM changes on the screen."
    },
    "syntax": "useLayoutEffect(() => {\n  // code\n}, [dependencies]);",
    "example": "useLayoutEffect(() => {\n  const height = elementRef.current?.offsetHeight;\n  console.log(height);\n}, []);",
    "video": "https://www.youtube.com/embed/V4OYCYvKXGM"
  },
  {
    "id": "useId",
    "name": "useId",
    "description": {
      "tj": "Барои сохтани ID-и уникалӣ дар React истифода мешавад.",
      "ru": "Используется для создания уникального ID в React.",
      "en": "Used to generate a unique ID in React."
    },
    "explanation": {
      "tj": "useId барои сохтани ID-ҳои устувор ва уникалӣ, махсусан барои пайваст кардани label ва input ё дигар accessibility attributes истифода мешавад.",
      "ru": "useId используется для создания стабильных и уникальных ID, особенно для связывания label и input или других accessibility attributes.",
      "en": "useId is used to generate stable, unique IDs, especially for linking a label and an input or for other accessibility attributes."
    },
    "syntax": "const id = useId();",
    "example": "const id = useId();\n\n<label htmlFor={id}>Ном</label>\n<input id={id} />"
  },
  {
    "id": "useImperativeHandle",
    "name": "useImperativeHandle",
    "description": {
      "tj": "Имкон медиҳад, ки component муайян кунад чӣ API тавассути ref дастрас бошад.",
      "ru": "Позволяет component определить, какой API будет доступен через ref.",
      "en": "Lets a component decide which API is exposed through a ref."
    },
    "explanation": {
      "tj": "useImperativeHandle асосан ҳангоми кор бо ref истифода мешавад ва ба component имкон медиҳад, ки танҳо метод ё арзишҳои лозимиро ба component-и беруна пешниҳод кунад.",
      "ru": "useImperativeHandle в основном используется при работе с ref и позволяет component предоставлять внешнему component только нужные методы или значения.",
      "en": "useImperativeHandle is mainly used when working with a ref, and it lets a component expose only the methods or values that are needed to an outside component."
    },
    "syntax": "useImperativeHandle(ref, () => ({\n  method() {}\n}));",
    "example": "useImperativeHandle(ref, () => ({\n  focus() {\n    inputRef.current.focus();\n  }\n}));"
  },
  {
    "id": "useDebugValue",
    "name": "useDebugValue",
    "description": {
      "tj": "Барои нишон додани маълумоти иловагӣ дар React DevTools истифода мешавад.",
      "ru": "Используется для отображения дополнительной информации в React DevTools.",
      "en": "Used to show extra information in React DevTools."
    },
    "explanation": {
      "tj": "useDebugValue асосан барои custom Hook-ҳо истифода мешавад, то developer дар React DevTools ҳолати Hook-ро осонтар бинад.",
      "ru": "useDebugValue в основном используется для custom Hook-ов, чтобы developer мог легче увидеть состояние Hook в React DevTools.",
      "en": "useDebugValue is mainly used for custom Hooks, so that a developer can more easily see the Hook's state in React DevTools."
    },
    "syntax": "useDebugValue(value);",
    "example": "function useOnlineStatus(isOnline) {\n  useDebugValue(isOnline ? 'Online' : 'Offline');\n  return isOnline;\n}"
  },
  {
    "id": "useDeferredValue",
    "name": "useDeferredValue",
    "description": {
      "tj": "Барои ба таъхир гузоштани навсозии як қисми UI истифода мешавад.",
      "ru": "Используется для отложенного обновления части UI.",
      "en": "Used to defer the update of a part of the UI."
    },
    "explanation": {
      "tj": "useDeferredValue ба React имкон медиҳад, ки арзиши навро фавран барои ҳамаи қисмҳои UI истифода набарад ва навсозии қисми камаҳамиятро баъдтар иҷро кунад.",
      "ru": "useDeferredValue позволяет React не применять новое значение сразу ко всем частям UI и выполнить обновление менее важной части позже.",
      "en": "useDeferredValue lets React avoid applying a new value to every part of the UI immediately, and update the less important part later."
    },
    "syntax": "const deferredValue = useDeferredValue(value);",
    "example": "const deferredQuery = useDeferredValue(query);\n\n<SearchResults query={deferredQuery} />"
  },
  {
    "id": "useTransition",
    "name": "useTransition",
    "description": {
      "tj": "Барои ҳамчун non-blocking нишон додани баъзе навсозии UI истифода мешавад.",
      "ru": "Используется, чтобы пометить некоторые обновления UI как non-blocking.",
      "en": "Used to mark some UI updates as non-blocking."
    },
    "explanation": {
      "tj": "useTransition имкон медиҳад, ки баъзе state update-ҳо ҳамчун transition қайд карда шаванд, то interaction-и муҳимтар барои корбар responsive монад.",
      "ru": "useTransition позволяет пометить некоторые state update как transition, чтобы более важное для пользователя interaction оставалось responsive.",
      "en": "useTransition lets you mark some state updates as a transition, so that the more important interaction for the user stays responsive."
    },
    "syntax": "const [isPending, startTransition] = useTransition();",
    "example": "const [isPending, startTransition] = useTransition();\n\nstartTransition(() => {\n  setTab(nextTab);\n});"
  },
  {
    "id": "useSyncExternalStore",
    "name": "useSyncExternalStore",
    "description": {
      "tj": "Барои пайваст шудан ба external store истифода мешавад.",
      "ru": "Используется для подключения к external store.",
      "en": "Used to subscribe to an external store."
    },
    "explanation": {
      "tj": "useSyncExternalStore барои React component-ҳое мебошад, ки бояд ба state-и беруна аз React, масалан store-и махсус ё системаи subscription, пайваст шаванд.",
      "ru": "useSyncExternalStore предназначен для React component, которым нужно подключаться к state вне React, например к собственному store или системе subscription.",
      "en": "useSyncExternalStore is meant for React components that need to connect to state outside of React, such as a custom store or a subscription system."
    },
    "syntax": "const snapshot = useSyncExternalStore(\n  subscribe,\n  getSnapshot\n);",
    "example": "const value = useSyncExternalStore(\n  subscribe,\n  getSnapshot\n);"
  },
  {
    "id": "useInsertionEffect",
    "name": "useInsertionEffect",
    "description": {
      "tj": "Барои ворид кардани CSS пеш аз дигар effect-ҳо истифода мешавад.",
      "ru": "Используется для добавления CSS до выполнения других effect-ов.",
      "en": "Used to insert CSS before other effects run."
    },
    "explanation": {
      "tj": "useInsertionEffect асосан барои library-ҳое пешбинӣ шудааст, ки CSS-ро динамикӣ ба DOM ворид мекунанд. Дар application-ҳои оддии React одатан истифодаи он зарур нест.",
      "ru": "useInsertionEffect в основном предназначен для library, которые динамически добавляют CSS в DOM. В обычных application на React его использование, как правило, не требуется.",
      "en": "useInsertionEffect is mainly intended for libraries that insert CSS into the DOM dynamically. In regular React applications, using it is usually not necessary."
    },
    "syntax": "useInsertionEffect(() => {\n  // code\n}, [dependencies]);",
    "example": "useInsertionEffect(() => {\n  const style = document.createElement('style');\n  document.head.appendChild(style);\n}, []);"
  }
];

export default reactHooks;