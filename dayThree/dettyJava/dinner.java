import java.util.Scanner;
public class CountLongWords {

    // Function to count words longer than 5 letters
    public static int countWords(String sentence) {
        String[] words = sentence.split("\\s+");
        int count = 0;

        for (int i = 0; i < words.length; i++) {
            String word = words[i].replaceAll("[^a-zA-Z]", "");

            if (word.length() > 5) {
                count++;
            }
        }
        return count;
    }
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.println("Enter a sentence:");
        String sentence = input.nextLine();
        int result = countWords(sentence);

        System.out.println("Number of words longer than 5 letters: " + result);

        input.close();
    }
}
