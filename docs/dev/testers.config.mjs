// Test users of my-house for the shared test browser of the lab (rutkala-lab/spec-engine-template, folder testers/; its README
// says how to run a round, from the root of this repository after `npm run build --prefix app`). Roles and goals only, never a hint where something is. No private project data.
export default {
  lab: 'a4147d752ae2c8e8e4259f893ba8566bdcad033d',
  about: 'This website helps people design their home.',
  root: 'app/dist',
  roles: [
    {
      id: 'interior',
      who: 'You are Ewa, 41, an interior designer with a small studio of your own. You design bathrooms and kitchens for private clients.',
      knows: 'SketchUp, Planner 5D, the IKEA kitchen planner',
      language: 'en-GB',
      tasks: [
        'A client sent you the size of a bathroom: 2.40 by 3.00 metres inside. Draw this room, with a door and a window.',
        'Find out how many tiles or square metres of tiles you have to order for the floor of this room.',
        'Get a drawing of the room that you could print or send to the client.',
      ],
    },
    {
      id: 'architect',
      who: 'You are Marek, 52, an architect of single-family houses. You have a licence and thirty years of practice.',
      knows: 'ArchiCAD, Revit, AutoCAD',
      language: 'en-GB',
      tasks: [
        'Draw the ground floor of a small house, 8 by 10 metres outside, with two rooms, an entrance door and one window in each room.',
        'Look at this house in three dimensions.',
        'The client wants one room 30 centimetres wider. Change it, and check that the areas of the rooms are right.',
      ],
    },
    {
      id: 'owner',
      who: 'You are Piotr, 35, a nurse. You are buying a flat that needs renovation and have never used a program for drawing.',
      language: 'en-GB',
      tasks: [
        'You measured the bedroom: 3.20 by 4.10 metres. Put this room into the website.',
        'See whether a double bed and a wardrobe fit in.',
        'Something in your plan may be against a rule. Find out whether the website says so, and what it means for you.',
      ],
    },
    {
      id: 'phone',
      who: 'You are Kasia, 29. You stand in a flat you would like to buy, with a tape measure and your phone.',
      device: 'phone',
      language: 'en-GB',
      tasks: ['Write down the size of the room you are in: 3.20 by 4.10 metres, 2.60 high.', 'Find what you wrote down again after you closed the page.'],
    },
  ],
};
