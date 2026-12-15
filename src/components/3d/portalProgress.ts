/**
 * Shared, mutable zoom progress (0 = room overview, 1 = inside monitor).
 *
 * The 3D components read it inside `useFrame`, so the camera and the room
 * follow the scroll every frame without React re-rendering the whole scene.
 */
export const portalProgress = { current: 0 };
