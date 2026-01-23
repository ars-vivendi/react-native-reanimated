#pragma once

#include <atomic>
#include <memory>
#include <optional>
#include <string>

#include <reanimated/CSS/easing/EasingFunctions.h>

namespace reanimated {

/**
 * Butter Animation Manager - Stores global animation config for Option C.
 *
 * When withAnimation() is called from JS:
 * 1. beginFrame() stores the config
 * 2. React re-renders, setViewStyle() triggers PropsObserver
 * 3. CSSTransition::run() reads globalConfig_ and uses it instead of per-transition settings
 * 4. endFrame() clears the config (called in microtask)
 * 
 * Uses atomic<shared_ptr> for lock-free reads in the hot path (getConfig).
 */
class ButterAnimationManager {
 public:
  struct GlobalAnimationConfig {
    double duration;           // Animation duration in ms
    css::EasingFunction easingFunction;
    double delay = 0;
    bool allowDiscrete = true; // For Butter, allow all properties to animate
  };

  /**
   * Begin an animation frame with the given config.
   * Called from JS via beginAnimationFrame().
   */
  void beginFrame(GlobalAnimationConfig config) {
    std::atomic_store(&globalConfig_, 
        std::make_shared<GlobalAnimationConfig>(std::move(config)));
  }

  /**
   * End the animation frame, clearing the global config.
   * Called from JS via endAnimationFrame() in a microtask.
   */
  void endFrame() {
    std::atomic_store(&globalConfig_, std::shared_ptr<GlobalAnimationConfig>(nullptr));
  }

  /**
   * Get the current global animation config if set.
   * Called by CSSTransition::run() to override per-transition settings.
   * Lock-free read using atomic_load.
   */
  std::optional<GlobalAnimationConfig> getConfig() const {
    auto config = std::atomic_load(&globalConfig_);
    if (config) {
      return *config;
    }
    return std::nullopt;
  }

  /**
   * Check if there's an active animation frame.
   */
  bool isAnimating() const {
    return std::atomic_load(&globalConfig_) != nullptr;
  }

 private:
  std::shared_ptr<GlobalAnimationConfig> globalConfig_;
};

} // namespace reanimated
