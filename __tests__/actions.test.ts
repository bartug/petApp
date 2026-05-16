import {applyAction, createInitialPet} from '../src/game/actions';

describe('applyAction', () => {
  const pet = createInitialPet({
    ownerUid: 'u1',
    species: 'cat',
    name: 'Mochi',
    skinId: 'cat_default',
    now: 0,
  });

  it('feed restores hunger up to cap', () => {
    const fed = applyAction({...pet, hunger: 50}, 'feed', 1000);
    expect(fed.hunger).toBe(80);
    expect(fed.lastTickAt).toBe(1000);
  });

  it('drink restores thirst', () => {
    const drank = applyAction({...pet, thirst: 40}, 'drink', 1000);
    expect(drank.thirst).toBe(70);
  });

  it('pet increases love', () => {
    const loved = applyAction({...pet, love: 50}, 'pet', 1000);
    expect(loved.love).toBe(75);
  });

  it('wc improves cleanliness', () => {
    const clean = applyAction({...pet, cleanliness: 30}, 'wc', 1000);
    expect(clean.cleanliness).toBe(65);
  });

  it('play increases love but reduces energy', () => {
    const played = applyAction({...pet, love: 50, energy: 80}, 'play', 1000);
    expect(played.love).toBe(65);
    expect(played.energy).toBe(70);
  });

  it('sleep restores energy', () => {
    const slept = applyAction({...pet, energy: 30}, 'sleep', 1000);
    expect(slept.energy).toBe(70);
  });

  it('caps at STAT_MAX', () => {
    const fed = applyAction({...pet, hunger: 90}, 'feed', 1000);
    expect(fed.hunger).toBe(100);
  });
});

describe('createInitialPet', () => {
  it('starts with reasonable stats', () => {
    const pet = createInitialPet({
      ownerUid: 'u1',
      species: 'cat',
      name: 'Mochi',
      skinId: 'cat_default',
      now: 12345,
    });
    expect(pet.hunger).toBe(80);
    expect(pet.mood).toBe('happy');
    expect(pet.lastTickAt).toBe(12345);
    expect(pet.id).toContain('u1');
  });
});
