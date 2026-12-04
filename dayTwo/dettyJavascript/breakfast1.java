public class SplitString {

    public static String[] splitWords(String text) {
        return text.split(" ");
    }
    public static void main(String[] args) {

        String sentence = "I love programming";
        String[] words = splitWords(sentence);

        for (int i = 0; i < words.length; i++) {
            System.out.println(words[i]);
        }
    }
}
