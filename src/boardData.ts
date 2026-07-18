export type Clue = {
  value: 200 | 400 | 600 | 800 | 1000;
  clue: string;
  response: string;
};

export type Category = {
  title: string;
  clues: Clue[];
};

export const RN_JEOPARDY_BOARD: Category[] = [
  {
    title: "FABRIC OF REALITY",
    clues: [
      {
        value: 200,
        clue: "This C++ structure is the immutable source of truth for the UI in the New Architecture. The native Host view tree is derived from it, so direct mutations to UIViews are frequently lost on the next commit.",
        response: "What is the Shadow Tree?"
      },
      {
        value: 400,
        clue: "In Fabric, each React component maps to one or more native Host views (or is flattened away). Analytics SDKs that walk the UIView hierarchy must understand this mapping and View Flattening to correctly identify elements for masking or event attribution.",
        response: "What is the Host view (or Host tree / component-to-native mapping)?"
      },
      {
        value: 600,
        clue: "Because the Shadow Tree is immutable, any analytics annotation or tracking state that needs to survive React updates must be applied by creating a new revision of the affected Shadow Nodes and committing them through this path rather than mutating the live UIView.",
        response: "What is a Shadow Node update / the commit phase?"
      },
      {
        value: 800,
        clue: "Traditional method swizzling of UIView or UIControl methods still works on the Host side, but for pure Fabric components the preferred low-overhead observation surface is these descriptors or the mounting layer that notifies when Host views are created, updated, or destroyed.",
        response: "What are Component Descriptors / Fabric mounting hooks?"
      },
      {
        value: 1000,
        clue: "A senior design for zero-overhead view capture under Fabric prefers diffing successive Shadow Tree snapshots (or listening to mount transactions) over recursive UIView walks every frame, because the Shadow Tree already contains layout, props, and hierarchy in a thread-safe, serializable form.",
        response: "What is Shadow Tree differential capture (or mount-transaction observation)?"
      }
    ]
  },
  {
    title: "LIQUID GLASS HOSTS",
    clues: [
      {
        value: 200,
        clue: "Expo provides this package/component that wraps the native UIVisualEffectView / UIGlassEffect APIs so React Native apps can use authentic Liquid Glass materials on iOS 26+.",
        response: "What is expo-glass-effect / GlassView / GlassContainer?"
      },
      {
        value: 400,
        clue: "Under Liquid Glass, React Native custom bar buttons and certain controls get wrapped in private UIKit containers (for example _UITAMICAdaptorView or similar ItemWrapper views). These can collapse or shift layout after navigation cycles if Auto Layout is not explicit, breaking both UI and hierarchy-based capture.",
        response: "What are Liquid Glass bar-button / platter adaptor wrappers?"
      },
      {
        value: 600,
        clue: "Because Liquid Glass introduces additional decorative and material layers, the native Host view hierarchy that an RN analytics SDK sees is deeper and less stable than pre-iOS 26, requiring more robust path generation or semantic identification instead of brittle index-based selectors.",
        response: "What is the increased hierarchy depth / selector instability caused by Liquid Glass wrappers?"
      },
      {
        value: 800,
        clue: "For accurate visual replay of RN screens that use Liquid Glass (native or via Expo), prefer capturing the Host view tree structure plus material metadata over pixel snapshots, because the glass refraction and tint are expensive to re-render and can change at runtime via the iOS 27 slider.",
        response: "What is structural + material metadata capture for glass Host views?"
      },
      {
        value: 1000,
        clue: "In a hybrid RN + native app on iOS 27, Liquid Glass navigation and control layers sit in the functional layer while RN content lives in the content layer. An analytics package must correctly distinguish and attribute events across this boundary without double-counting or missing interactions that cross the glass/content divide.",
        response: "What is the functional (glass) vs content layer boundary in hybrid capture?"
      }
    ]
  },
  {
    title: "OUT WITH THE BRIDGE",
    clues: [
      {
        value: 200,
        clue: "This communication mechanism between JavaScript and native, once the core of every React Native app, has been fully removed in current versions. Any analytics code still assuming asynchronous serialized messages will either fail or introduce unnecessary overhead.",
        response: "What is the (old) Bridge?"
      },
      {
        value: 400,
        clue: "This imperative API for mutating native views directly from JavaScript (commonly used in older analytics or animation code) no longer works reliably under Fabric and must be replaced with state-driven updates or Shadow Tree communication.",
        response: "What is setNativeProps?"
      },
      {
        value: 600,
        clue: "The previous renderer and its associated UIManager patterns have been retired. Hierarchy inspection and event capture that relied on the old native view management model need complete rewrites for the immutable C++ Shadow Tree world.",
        response: "What is the Paper renderer / Old Architecture UIManager?"
      },
      {
        value: 800,
        clue: "Legacy native modules written against the old RCT_EXPORT_METHOD style or Bridge-dependent patterns incur interop overhead or simply break. Analytics SDKs must migrate to this modern system for type-safe, lazy, low-overhead access.",
        response: "What are TurboModules (or the New Architecture module system)?"
      },
      {
        value: 1000,
        clue: "On the host iOS side, the same deprecations that hit pure native apps (mandatory UIScene lifecycle for SDK 27 builds, UIScreen.main, status-bar accessors) still apply to the React Native host application. Analytics packages that only hooked the AppDelegate will miss multi-window or scene events.",
        response: "What are the iOS 27 scene / UIScreen / status-bar deprecations that still affect the RN host?"
      }
    ]
  },
  {
    title: "TURBO & JSI",
    clues: [
      {
        value: 200,
        clue: "This is the modern, lazy-loaded, Codegen-typed replacement for the old Native Modules system. Analytics SDKs should expose their core capture and event APIs through it for better startup performance and type safety.",
        response: "What are TurboModules?"
      },
      {
        value: 400,
        clue: "The low-level C++ interface that enables direct, synchronous calls between JavaScript and native code with minimal (or zero) serialization, eliminating the performance tax of the old asynchronous bridge for high-frequency events.",
        response: "What is JSI (the JavaScript Interface)?"
      },
      {
        value: 600,
        clue: "Expo’s recommended API for authoring native modules and views that work seamlessly with both the New Architecture and Codegen. It is the preferred way to package a performant analytics native module for RN/Expo apps.",
        response: "What is the Expo Modules API?"
      },
      {
        value: 800,
        clue: "Starting with recent Expo SDK versions, many packages ship as these pre-built binaries instead of source. This dramatically speeds up clean builds but requires any native analytics code to be compatible with static linking and the New Architecture.",
        response: "What are precompiled XCFrameworks?"
      },
      {
        value: 1000,
        clue: "The highest-performance pattern for an RN analytics / session-replay package is to implement the heavy lifting of hierarchy inspection, event interception, and state observation entirely inside a TurboModule (or custom Fabric component) so that the JS side only receives summarized, already-filtered events and never walks the native tree or crosses JSI for every touch or frame.",
        response: "What is a native-side TurboModule / Fabric-backed capture engine?"
      }
    ]
  },
  {
    title: "HOST SWIZZLE",
    clues: [
      {
        value: 200,
        clue: "Because Fabric creates and owns the native Host views, traditional broad UIView category swizzling performed at +load time still works, but it now only sees the final mounted Host tree after the Shadow Tree has been committed and flattened.",
        response: "What is swizzling Host views (or platform Host components)?"
      },
      {
        value: 400,
        clue: "Direct mutation of a mounted Host UIView by an analytics SDK (for example adding an accessibility identifier or tracking overlay) is frequently lost on the next React commit unless the change is also reflected back through this structure.",
        response: "What is the Shadow Tree / Shadow Node?"
      },
      {
        value: 600,
        clue: "For multi-SDK safety in the RN host, the same original-IMP chaining discipline is required when interposing on Host view methods. Collisions between analytics, monitoring, and RN’s own internal swizzles remain a top source of silent event loss.",
        response: "What is proper original IMP preservation / swizzle chaining?"
      },
      {
        value: 800,
        clue: "A preferred modern alternative to blanket method swizzling of every Host view is to observe mount/unmount and prop updates via Fabric’s ComponentDescriptor or commit/mounting transaction observers, which give structured access without runtime method-table changes.",
        response: "What are Fabric ComponentDescriptors / mounting observers / commit hooks?"
      },
      {
        value: 1000,
        clue: "In a zero-overhead design, an analytics TurboModule can register for host-view lifecycle events and only interpose (or sample) on the specific views that match privacy or capture rules, avoiding the global performance tax of swizzling every UIView in the process.",
        response: "What is selective / targeted host-view observation via TurboModule or Fabric interop?"
      }
    ]
  },
  {
    title: "ZERO OVERHEAD",
    clues: [
      {
        value: 200,
        clue: "Instead of continuous hierarchy walks or high-frequency JSI crossings, a well-designed RN analytics package moves the majority of capture work into this kind of native module so the JS thread only receives already-filtered, summarized events.",
        response: "What is a native TurboModule (or Fabric-backed) capture engine?"
      },
      {
        value: 400,
        clue: "Modern session-replay systems in React Native strongly prefer this style of capture over screenshots or repeated drawHierarchy calls because it keeps device CPU and battery cost dramatically lower and moves reconstruction to the player or server.",
        response: "What is structural / wireframe / differential (Shadow Tree or Host) capture?"
      },
      {
        value: 600,
        clue: "To keep high-frequency event or hierarchy capture from ever blocking the JS or main thread, production-grade packages move the heavy work of scanning, diffing, or filtering into this kind of processing.",
        response: "What is async / background (or native-side) view scanning?"
      },
      {
        value: 800,
        clue: "With the UIScene lifecycle now mandatory for apps built against the iOS 27 SDK, analytics must register for session boundaries, activation, and multi-window events on the host side rather than relying solely on the old AppDelegate entry points or pure JS lifecycle listeners.",
        response: "What is the UISceneDelegate / scene lifecycle methods on the RN host?"
      },
      {
        value: 1000,
        clue: "A senior-level zero-overhead design for RN on iOS 27 typically combines (1) selective host-view observation or limited interposition, (2) TurboModule/JSI for efficient event piping, and (3) Shadow Tree or mount-transaction diffs, all gated by sampling rates and dirty-region detection so that neither the JS thread nor the main thread pays a continuous tax.",
        response: "What is selective host + Shadow Tree differential capture via TurboModule?"
      }
    ]
  }
];
