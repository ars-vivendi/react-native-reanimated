#pragma once

#include <reanimated/Butter/ButterAnimationManager.h>
#include <reanimated/CSS/easing/EasingFunctions.h>

#include <jsi/jsi.h>
#include <string>

namespace reanimated {

using namespace facebook;

/**
 * Parse a Butter animation config from JS.
 * 
 * Expected format:
 * {
 *   duration: number,       // ms
 *   easing: string,         // "ease", "linear", "ease-in", etc. or "cubic-bezier(x1,y1,x2,y2)"
 *   delay: number           // ms (optional)
 * }
 */
inline ButterAnimationManager::GlobalAnimationConfig parseButterAnimationConfig(
    jsi::Runtime &rt,
    const jsi::Value &configValue) {
  if (!configValue.isObject()) {
    throw jsi::JSError(rt, "[Butter] Animation config must be an object");
  }

  const auto config = configValue.asObject(rt);
  
  ButterAnimationManager::GlobalAnimationConfig result;
  
  // Parse duration (required)
  if (!config.hasProperty(rt, "duration")) {
    throw jsi::JSError(rt, "[Butter] Animation config must have 'duration'");
  }
  result.duration = config.getProperty(rt, "duration").asNumber();
  
  // Parse easing (optional, defaults to "ease")
  if (config.hasProperty(rt, "easing")) {
    const auto easingValue = config.getProperty(rt, "easing");
    if (easingValue.isString()) {
      const auto easingStr = easingValue.asString(rt).utf8(rt);
      // Check if it's a cubic-bezier string
      if (easingStr.rfind("cubic-bezier(", 0) == 0) {
        // Parse cubic-bezier(x1,y1,x2,y2)
        double x1, y1, x2, y2;
        if (sscanf(easingStr.c_str(), "cubic-bezier(%lf,%lf,%lf,%lf)", &x1, &y1, &x2, &y2) == 4) {
          result.easingFunction = css::cubicBezier(x1, y1, x2, y2);
        } else {
          result.easingFunction = css::getPredefinedEasingFunction("ease");
        }
      } else {
        result.easingFunction = css::getPredefinedEasingFunction(easingStr);
      }
    } else {
      result.easingFunction = css::getPredefinedEasingFunction("ease");
    }
  } else {
    result.easingFunction = css::getPredefinedEasingFunction("ease");
  }
  
  // Parse delay (optional, defaults to 0)
  if (config.hasProperty(rt, "delay")) {
    result.delay = config.getProperty(rt, "delay").asNumber();
  } else {
    result.delay = 0;
  }
  
  // Always allow discrete properties in Butter
  result.allowDiscrete = true;
  
  return result;
}

} // namespace reanimated
