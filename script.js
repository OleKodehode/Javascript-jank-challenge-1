/*
    GENERAL RESTRICTIONS:
     - Do not modify anything that is not explicitly marked as modifyable
     - You're not allowed to declare any values that aren't already declared
     - You're not allowed to use string literals or -templates (i.e. "string", 'string' or `string`)
*/

const functionName = "Hello, world!"; // <--- You're allowed to modify this string!

({
  [functionName]() {
    // And you're allowed to edit from here...

    // Utilizing the decleared const to set the correct string value
    // document.body.firstElementChild.textContent = functionName;

    // Just changing the textContent of the p-tag element with textContent & String.fromCharCode().
    // document.body.firstElementChild.textContent =
    //   String.fromCharCode(
    //     72,
    //     101,
    //     108,
    //     108,
    //     111,
    //     44,
    //     32,
    //     119,
    //     111,
    //     114,
    //     108,
    //     100,
    //     33);

    // Utilizing innerHTML to insert new p-tags inside the existing p tag to get line breaks for repeats.
    // Uses the pre-exisitng p-tag as a container as to not wipe out the script tag within body.
    // document.body.firstElementChild.innerHTML = String.fromCharCode(
    //   60, // <
    //   112, // p
    //   62, // >
    //   72, // H
    //   101, // e
    //   108, // l
    //   108, // l
    //   111, // o
    //   44, // ,
    //   32, // <space>
    //   119, // w
    //   111, // o
    //   114, // r
    //   108, // l
    //   100, // d
    //   33, // !
    //   60, // <
    //   47, // /
    //   112, // p
    //   62 // >
    // ).repeat(20);

    // Utilizing innerHTML to make it into an anchor tag instead
    document.body.firstElementChild.innerHTML = String.fromCharCode(
      60,
      97,
      32,
      104,
      114,
      101,
      102,
      61,
      34,
      104,
      116,
      116,
      112,
      115,
      58,
      47,
      47,
      121,
      111,
      117,
      116,
      117,
      46,
      98,
      101,
      47,
      100,
      81,
      119,
      52,
      119,
      57,
      87,
      103,
      88,
      99,
      81,
      34,
      32,
      116,
      97,
      114,
      103,
      101,
      116,
      61,
      34,
      95,
      98,
      108,
      97,
      110,
      107,
      34,
      62,
      72,
      101,
      108,
      108,
      111,
      44,
      32,
      119,
      111,
      114,
      108,
      100,
      33,
      60,
      47,
      97,
      62
    );

    // ...To here!
  },
})[functionName]();
