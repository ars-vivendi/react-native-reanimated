'use strict';

import { ReanimatedError } from '../common/errors';
import { jsVersion as reanimatedVersion } from './jsVersion';

// Use dynamic require to avoid TypeScript including scripts folder in build output
// eslint-disable-next-line @typescript-eslint/no-require-imports
const validateWorkletsVersion = require('@ars-vivendi/react-native-reanimated/scripts/validate-worklets-version');

export function assertWorkletsVersion() {
  const result = validateWorkletsVersion(reanimatedVersion);

  if (!result.ok) {
    throw new ReanimatedError(result.message);
  }
}
