namespace nko_oya2.Nko.Core;

public class NkoEngine
{
	const string URL = "https://raw.githubusercontent.com/cet-t/nko-bot/refs/heads/main/cands.csv";

	public static async Task<HashSet<(char[], int)>> LoadCandies()
    {
	    using (var client = new HttpClient())
		{
			client.BaseAddress = new Uri(URL);
			var response = await client.GetStringAsync(URL);
        }

        var candies = new HashSet<(char[], int)>();
        return candies;
    }

    public static List<NkoResult> GetResults(in char[] input)
	{
		var results = new List<NkoResult>();
		return results;
	}
}
