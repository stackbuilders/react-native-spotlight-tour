import { expect } from "@assertive-ts/core";
import { render } from "@testing-library/react-native";
import { Rect } from "react-native-svg";
import { it, suite } from "vitest";

import { RectShape } from "../../../../src/lib/components/tour-overlay/shapes/RectShape.component";

const setReference = (): void => undefined;

suite("[Integration] RectShape.component.test.tsx", () => {
  it.each([
    { expected: 8, size: -3.231101 },
    { expected: 8, size: 0 },
    { expected: 8, size: 8 },
    { expected: 8.5, size: 8.5 },
    { expected: 335, size: 335 },
  ])("renders size $size as $expected", ({ expected, size }) => {
    const { UNSAFE_getByType: getByType } = render(
      <RectShape
        motion="bounce"
        padding={0}
        setReference={setReference}
        spot={{ height: size, width: size, x: 0, y: 0 }}
        useNativeDriver={false}
      />,
    );

    const rect = getByType(Rect);
    expect(rect.props.width as number).toBeEqual(expected);
    expect(rect.props.height as number).toBeEqual(expected);
  });
});
