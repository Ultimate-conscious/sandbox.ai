export function generateUniqueNameForContainer() {
    const availabeMeaninhFulWords = ["agile","brave","calm","delightful","eager","fancy","gentle","happy","inventive","jolly","kind","lively","merry","nice","obedient","proud","quick","royal","silly","thankful","victorious","witty","zealous","forest","river","mountain","ocean","sky","meadow","valley","desert","island","canyon","waterfall","glacier","volcano","prairie","swamp","reef","lagoon","bayou","tundra"];

    //now a name by picking 3 randowm words from the above array and joining them with hyphen
    const name = Array.from({ length: 3 }, () => {
        const randomIndex = Math.floor(Math.random() * availabeMeaninhFulWords.length);
        return availabeMeaninhFulWords[randomIndex];
    }).join("-");
    
    return name;
}

export const apiResponse = (statusCode: number, message: string, data: any = null, errors = null) => {
  const success = statusCode >= 200 && statusCode < 300;
  return {
    statusCode,
    success,
    message,
    data,
    errors,
  };
};
