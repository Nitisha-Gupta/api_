import { Hono } from "hono";
import { serve } from "@hono/node-server";

const app = new Hono();

function processData(data) {
  const result = {
    is_success: true,
    user_id: "nitisha_gupta_26032002", 
    email: "nitishagupta2022@vitbhopal.ac.in", 
    roll_number: "22BCE11074", 
    odd_numbers: [],
    even_numbers: [],
    alphabets: [],
    special_characters: [],
    sum: "0",
    concat_string: "",
  };

  let numSum = 0;
  let alphabetChars = [];

  try {
    for (const item of data) {
      const str = String(item);

      // Checking if it is a number
      if (!isNaN(str) && !isNaN(parseFloat(str)) && str.trim() !== "") {
        const num = parseInt(str);
        numSum += num;

        if (num % 2 === 0) {
          result.even_numbers.push(str);
        } else {
          result.odd_numbers.push(str);
        }
      }

      // alphabet character
      else if (/^[a-zA-Z]+$/.test(str)) {
        result.alphabets.push(str.toUpperCase());

        
        for (const char of str) {
          alphabetChars.push(char.toLowerCase());
        }
      }

      else if (!/^[a-zA-Z0-9]+$/.test(str)) {
        result.special_characters.push(str);
      }
    }

    result.sum = numSum.toString();

    
    if (alphabetChars.length > 0) {
      alphabetChars.reverse();
      let concatString = "";
      for (let i = 0; i < alphabetChars.length; i++) {
        if (i % 2 === 0) {
          concatString += alphabetChars[i].toUpperCase();
        } else {
          concatString += alphabetChars[i].toLowerCase();
        }
      }
      result.concat_string = concatString;
    }

    return result;
  } catch (error) {
    return {
      is_success: false,
      user_id: "adamya_gupta_26032002", 
      email: "adamyagupta.2011@gmail.com", 
      roll_number: "22BCE10277", 
      error: "Processing failed",
    };
  }
}


// POST endpoint for /bfhl
app.post("/bfhl", async (c) => {
  try {
    const body = await c.req.json();

    // Validating input
    if (!body || !body.data || !Array.isArray(body.data)) {
      return c.json(
        {
          is_success: false,
          user_id: "adamya_gupta_26032002",
          email: "adamyagupta.2011@gmail.com",
          roll_number: "22BCE10277",
          error: "Invalid input. 'data' should be an array.",
        },
        400,
      );
    }

    const result = processData(body.data);
    return c.json(result, 200);
  } catch (error) {
    return c.json(
      {
        is_success: false,
        user_id: "adamya_gupta_26032002",
        email: "adamyagupta.2011@gmail.com",
        roll_number: "22BCE1022",
        error: "Internal server error",
      },
      500,
    );
  }
});


app.get("/bfhl", (c) => {
  return c.json({
    success: 200,
  });
});

// Handling CORS
app.use("*", async (c, next) => {
  c.header("Access-Control-Allow-Origin", "*");
  c.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  c.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (c.req.method === "OPTIONS") {
    return c.text("", 204);
  }

  await next();
});

// Start server for local development
const port = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "production") {
  serve({
    fetch: app.fetch,
    port: port,
  });
  console.log(`Server running at http://localhost:${port}`);s
}

export default app;